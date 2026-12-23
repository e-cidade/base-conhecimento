import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitepress';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repositorio = 'https://github.com/e-cidade/base-conhecimento';

// Ordem das áreas no menu. Pastas novas aparecem sozinhas, depois destas.
const ordem = [
  'documentacao', 'arquitetura', 'modulos', 'municipios', 'desenvolvimento', 'padroes', 'manuais',
  'integracoes', 'licitacoes', 'agentes', 'skills', 'prompts', 'ferramentas',
  'seguranca', 'governanca',
];

// Nomes das pastas que não têm README.md.
const nomes = { ferramentas: 'Ferramentas de IA', governanca: 'Governança' };

const posicao = nome => (ordem.includes(nome) ? ordem.indexOf(nome) : ordem.length);
const paraIndex = caminho => caminho.replace(/(^|\/)README\.md$/, '$1index.md');

// Links para outras páginas ficam no site; os demais arquivos abrem no GitHub.
function destino(href, pagina) {
  const alvo = path.posix.join(path.posix.dirname(pagina), href.split('#')[0]);
  const noSite = alvo.endsWith('.md') && !alvo.split('/').some(p => p.startsWith('.'));
  return noSite ? paraIndex(href) : `${repositorio}/blob/main/${alvo}`;
}

// O nome no menu é o primeiro título (# ...) do arquivo.
function titulo(arquivo, reserva) {
  const achado = fs.readFileSync(arquivo, 'utf8').match(/^#\s+(.+)$/m);
  return achado ? achado[1].replace(/[`*]/g, '').trim() : reserva;
}

function itens(pasta) {
  return fs.readdirSync(path.join(raiz, pasta), { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))
    .flatMap(entrada => {
      const relativo = `${pasta}/${entrada.name}`;
      if (entrada.isDirectory()) {
        const grupo = secao(relativo);
        return grupo ? [grupo] : [];
      }
      if (!entrada.name.endsWith('.md') || entrada.name === 'README.md') return [];
      return [{
        text: titulo(path.join(raiz, relativo), entrada.name),
        link: `/${relativo.replace(/\.md$/, '')}`,
      }];
    });
}

function secao(pasta) {
  const inicio = path.join(raiz, pasta, 'README.md');
  const temInicio = fs.existsSync(inicio);
  const filhos = itens(pasta);
  if (!temInicio && !filhos.length) return null;
  return {
    text: temInicio ? titulo(inicio, pasta) : nomes[pasta] ?? path.basename(pasta),
    ...(temInicio && { link: `/${pasta}/` }),
    ...(filhos.length && { items: filhos, collapsed: true }),
  };
}

function menu() {
  return fs.readdirSync(raiz, { withFileTypes: true })
    .filter(e => e.isDirectory() && !e.name.startsWith('.') && e.name !== 'node_modules')
    .map(e => e.name)
    .sort((a, b) => posicao(a) - posicao(b) || a.localeCompare(b, 'pt-BR'))
    .map(secao)
    .filter(Boolean);
}

export default defineConfig({
  lang: 'pt-BR',
  title: 'Base de Conhecimento e-Cidade',
  description: 'Documentação técnica e funcional da comunidade e-Cidade',
  base: '/base-conhecimento/',
  cleanUrls: true,
  lastUpdated: true,

  // README.md continua sendo a página inicial de cada pasta, no GitHub e no site.
  rewrites: paraIndex,
  markdown: {
    // <exemplo> e {{ exemplo }} no texto aparecem como texto, sem quebrar o site.
    html: false,
    config(md) {
      for (const regra of ['text', 'code_inline']) {
        const original = md.renderer.rules[regra];
        md.renderer.rules[regra] = (...args) => original(...args).replaceAll('{{', '&#123;&#123;');
      }

      // O comentário <!-- mapa-ecidade --> fica invisível no GitHub e vira o mapa no site.
      md.core.ruler.push('mapa-ecidade', estado => {
        const i = estado.tokens.findIndex(t => t.type === 'inline' && t.content.trim() === '<!-- mapa-ecidade -->');
        if (i < 0) return;
        const mapa = new estado.Token('html_block', '', 0);
        mapa.content = '<MapaEcidade />\n';
        estado.tokens.splice(i - 1, 3, mapa);
      });
      md.core.ruler.push('readme-para-index', estado => {
        for (const bloco of estado.tokens) {
          for (const token of bloco.children ?? []) {
            const href = token.type === 'link_open' && token.attrGet('href');
            if (href && !/^([a-z]+:|#|\/)/i.test(href)) {
              token.attrSet('href', destino(href, estado.env.relativePath));
            }
          }
        }
      });
    },
  },

  themeConfig: {
    siteTitle: 'Base e-Cidade',
    nav: [
      { text: 'Início', link: '/' },
      { text: 'Contribuir', link: '/governanca/contribuicao' },
      { text: 'Observatório', link: 'https://e-cidade.github.io/modulos-ecidade/' },
    ],
    sidebar: menu(),
    socialLinks: [{ icon: 'github', link: repositorio }],
    editLink: { pattern: `${repositorio}/edit/main/:path`, text: 'Editar esta página no GitHub' },
    outline: { level: [2, 3], label: 'Nesta página' },
    lastUpdated: { text: 'Atualizado em' },
    docFooter: { prev: 'Anterior', next: 'Próxima' },
    darkModeSwitchLabel: 'Aparência',
    sidebarMenuLabel: 'Menu',
    returnToTopLabel: 'Voltar ao topo',
    notFound: {
      title: 'Página não encontrada',
      quote: 'O endereço pode ter mudado. Use a busca ou volte ao início.',
      linkText: 'Voltar ao início',
    },
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: 'Buscar', buttonAriaLabel: 'Buscar' },
          modal: {
            displayDetails: 'Mostrar detalhes',
            resetButtonTitle: 'Limpar busca',
            backButtonTitle: 'Fechar busca',
            noResultsText: 'Nenhum resultado para',
            footer: { selectText: 'abrir', navigateText: 'navegar', closeText: 'fechar' },
          },
        },
      },
    },
  },
});
