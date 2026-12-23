// Coleta contratos públicos de sistemas de gestão no PNCP e grava CANDIDATOS para revisão humana.
//
//   node ferramentas/coletar-contratos.mjs --uf RS       sistemas de gestão em um estado
//   node ferramentas/coletar-contratos.mjs --ecidade     contratos que citam o e-Cidade, em todo o país
//
// O PNCP derruba conexões em sequência rápida: há uma pausa entre consultas. Não reduza.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PAUSA = 8000;
const TENTATIVAS = 6;
const POR_PAGINA = 100;
const destino = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../municipios/dados');
const esperar = ms => new Promise(ok => setTimeout(ok, ms));

const [modo, valor] = process.argv.slice(2);
const uf = modo === '--uf' ? valor?.toUpperCase() : null;
if (modo !== '--ecidade' && !/^[A-Z]{2}$/.test(uf ?? '')) {
  console.error('Uso: coletar-contratos.mjs --uf RS | --ecidade');
  process.exit(2);
}

const termos = uf
  ? ['"software de gestão pública"', '"sistema de gestão pública"', '"gestão pública municipal"',
    '"sistema de gestão municipal"', '"sistema integrado de gestão"', '"gestão pública integrada"', 'SIAFIC']
  // "e-cidade" sozinho não serve: o PNCP ignora o hífen e devolve tudo que contém "cidade".
  : ['e-cidade software', '"sistema e-cidade"', '"software e-cidade"', 'ecidade', '"software público brasileiro"',
    'software livre gestão pública municipal'];

async function buscar(termo, pagina) {
  const url = 'https://pncp.gov.br/api/search/?' + new URLSearchParams({
    q: termo, tipos_documento: 'contrato', ordenacao: '-data', status: 'todos',
    pagina, tam_pagina: POR_PAGINA, ...(uf && { ufs: uf }),
  });
  for (let n = 1; ; n++) {
    try {
      const resposta = await fetch(url, { signal: AbortSignal.timeout(60000) });
      if (!resposta.ok) throw new Error('HTTP ' + resposta.status);
      return await resposta.json();
    } catch (erro) {
      if (n === TENTATIVAS) throw erro;
      await esperar(PAUSA * n);
    }
  }
}

const semAcento = s => (s ?? '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const citaEcidade = s => /(^|[^a-z0-9])e-?cidade([^a-z0-9]|$)/.test(semAcento(s));
const ehGestao = s => /(software|sistemas?|solucao|programas?)[^.;]{0,120}(gestao publica|gestao municipal|administracao publica|siafic)|siafic/.test(semAcento(s));
const ehCurso = s => /^.{0,80}\b(cursos?|inscricao)\b/s.test(semAcento(s));
// Empresário individual costuma ter o próprio nome como razão social.
const nomeFornecedor = nome => {
  const limpo = nome.replace(/\s+/g, ' ').trim();
  const empresa = /\b(ltda|s ?[/.]? ?a|eireli|sistemas?|tecnologias?|informatica|solucoes|software)\b/.test(semAcento(limpo));
  return empresa ? limpo : 'Empresário individual (nome omitido)';
};

const contratos = new Map();
const consultas = [];
for (const termo of termos) {
  const registro = { termo, total: null, lidos: 0 };
  consultas.push(registro);
  try {
    for (let pagina = 1; ; pagina++) {
      const { items = [], total = 0 } = await buscar(termo, pagina);
      registro.total = total;
      registro.lidos += items.length;
      for (const i of items) {
        const relevante = uf ? ehGestao(i.description) : citaEcidade(i.description);
        // Só órgãos municipais e pessoas jurídicas. O objeto não é gravado: pode citar nomes de servidores.
        if (!relevante || ehCurso(i.description) || i.cancelado || i.esfera_id !== 'M' || i.fornecedor_tipo_pessoa !== 'PJ') continue;
        const [, , cnpj, ano, sequencial] = i.item_url.split('/');
        contratos.set(i.numero_controle_pncp, {
          municipio_ibge: i.codigo_ibge, municipio: i.municipio_nome, uf: i.uf, orgao: i.orgao_nome.trim(),
          fornecedor: nomeFornecedor(i.fornecedor_nome), cita_ecidade: citaEcidade(i.description),
          vigencia_inicio: i.data_inicio_vigencia ?? null, vigencia_fim: i.data_fim_vigencia ?? null,
          fonte: `https://pncp.gov.br/app/contratos/${cnpj}/${ano}/${sequencial}`,
        });
      }
      await esperar(PAUSA);
      if (!items.length || registro.lidos >= total) break;
    }
  } catch (erro) {
    registro.erro = String(erro.cause?.code ?? erro.message);
  }
  console.error(JSON.stringify(registro));
}

if (consultas.every(c => c.erro)) {
  console.error('Nenhuma consulta funcionou; arquivo não alterado.');
  process.exit(1);
}
const arquivo = path.join(destino, `candidatos-${uf ? uf.toLowerCase() : 'ecidade'}.json`);
// Se alguma consulta falhou, mantém os registros anteriores que não voltaram desta vez.
if (consultas.some(c => c.erro) && fs.existsSync(arquivo)) {
  const vistos = new Set([...contratos.values()].map(r => r.fonte));
  const mantidos = JSON.parse(fs.readFileSync(arquivo, 'utf8')).registros.filter(r => !vistos.has(r.fonte));
  for (const r of mantidos) contratos.set(r.fonte, r);
  console.error(`Coleta incompleta: ${mantidos.length} registros anteriores mantidos.`);
}
const registros = [...contratos.values()].sort((a, b) =>
  a.uf.localeCompare(b.uf) || a.municipio.localeCompare(b.municipio, 'pt-BR')
  || (b.vigencia_fim ?? '').localeCompare(a.vigencia_fim ?? '') || a.fonte.localeCompare(b.fonte));
fs.mkdirSync(destino, { recursive: true });
fs.writeFileSync(arquivo, JSON.stringify({
  aviso: 'Candidatos coletados automaticamente e NÃO revisados. Fornecedor contratado não comprova qual sistema está em uso.',
  fonte: 'https://pncp.gov.br', consultado_em: new Date().toISOString().slice(0, 10), consultas, registros,
}, null, 2) + '\n');
console.error(`${registros.length} contratos em ${path.relative(process.cwd(), arquivo)}`);
