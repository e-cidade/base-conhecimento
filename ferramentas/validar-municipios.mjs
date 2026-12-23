// Confere municipios/dados/ecidade.json, que alimenta o mapa do site.
import fs from 'node:fs';

const { registros } = JSON.parse(fs.readFileSync(new URL('../municipios/dados/ecidade.json', import.meta.url), 'utf8'));
const erros = [];
const vistos = new Set();
const ehData = d => /^\d{4}-\d{2}-\d{2}$/.test(d) && !Number.isNaN(Date.parse(d));

for (const r of registros) {
  const erro = texto => erros.push(`${r.municipio ?? r.ibge ?? '?'}: ${texto}`);
  if (!/^\d{7}$/.test(r.ibge)) erro('ibge deve ser texto com 7 dígitos');
  if (vistos.has(r.ibge)) erro('município repetido');
  vistos.add(r.ibge);
  for (const campo of ['municipio', 'orgao', 'resumo']) if (!r[campo]) erro(`falta ${campo}`);
  if (!/^[A-Z]{2}$/.test(r.uf)) erro('uf inválida');
  if (!['em_uso', 'a_confirmar'].includes(r.situacao)) erro('situacao deve ser em_uso ou a_confirmar');
  if (!(r.latitude > -34 && r.latitude < 5.5 && r.longitude > -74.2 && r.longitude < -34)) erro('coordenadas fora do Brasil');
  if (!ehData(r.consultado_em)) erro('consultado_em deve ser AAAA-MM-DD');
  if (r.vigencia_fim !== null && !ehData(r.vigencia_fim)) erro('vigencia_fim deve ser AAAA-MM-DD ou null');
  if (!r.fontes?.length || r.fontes.some(f => !f.titulo || !/^https?:\/\//.test(f.url))) erro('informe ao menos uma fonte com titulo e url');
}
console.log(JSON.stringify({ municipios: registros.length, erros }, null, 2));
process.exitCode = erros.length ? 1 : 0;
