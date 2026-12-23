<script setup>
import { computed, shallowRef } from 'vue';
import brasil from './brasil.json';
import { registros } from '../../municipios/dados/ecidade.json';

// Mesma projeção usada para gerar os contornos em brasil.json.
const x = longitude => (longitude + 74.2) * 20 * 0.97;
const y = latitude => (5.5 - latitude) * 20;

const situacoes = { em_uso: 'Com registro de uso', a_confirmar: 'A confirmar' };
const total = situacao => registros.filter(r => r.situacao === situacao).length;
const data = iso => iso?.split('-').reverse().join('/');

// shallowRef mantém a identidade do registro, usada para destacar o ponto.
const escolhido = shallowRef(null);
const estados = computed(() => {
  const grupos = {};
  for (const r of registros) (grupos[r.uf] ??= []).push(r);
  return grupos;
});
</script>

<template>
  <section class="mapa" aria-label="Municípios com registro do e-Cidade">
    <svg viewBox="0 0 790 800" role="group" aria-label="Mapa do Brasil">
      <path v-for="e in brasil.ufs" :key="e.uf" :d="e.d" class="uf" :class="{ presente: estados[e.uf] }" />
      <circle
        v-for="r in registros" :key="r.ibge"
        :cx="x(r.longitude)" :cy="y(r.latitude)" :r="escolhido === r ? 9 : 6"
        :class="['ponto', r.situacao, { escolhido: escolhido === r }]"
        role="button" tabindex="0" :aria-label="`${r.municipio}, ${r.uf}: ${situacoes[r.situacao]}`"
        @click="escolhido = r" @keydown.enter="escolhido = r" @keydown.space.prevent="escolhido = r"
      ><title>{{ r.municipio }} / {{ r.uf }}</title></circle>
    </svg>

    <ul class="legenda">
      <li v-for="(nome, s) in situacoes" :key="s">
        <svg width="14" height="14" aria-hidden="true"><circle cx="7" cy="7" r="5" :class="['ponto', s]" /></svg>
        {{ nome }} ({{ total(s) }})
      </li>
    </ul>

    <p class="detalhe" aria-live="polite">
      <template v-if="escolhido">
        <strong>{{ escolhido.municipio }} / {{ escolhido.uf }}</strong> · {{ escolhido.orgao }}<br />{{ escolhido.resumo }}
      </template>
      <template v-else>Selecione um ponto para ver o município.</template>
    </p>

    <table>
      <thead><tr><th>Município</th><th>Órgão</th><th>Situação</th><th>Registro e fontes</th></tr></thead>
      <tbody v-for="(lista, uf) in estados" :key="uf">
        <tr v-for="r in lista" :key="r.ibge">
          <td>{{ r.municipio }} / {{ uf }}</td>
          <td>{{ r.orgao }}</td>
          <td>{{ situacoes[r.situacao] }}</td>
          <td>
            {{ r.resumo }}
            <template v-if="r.vigencia_fim"> Fim do contrato: {{ data(r.vigencia_fim) }}.</template>
            <span v-for="f in r.fontes" :key="f.url" class="fonte">
              <a :href="f.url" target="_blank" rel="noreferrer">{{ f.titulo }}</a>
            </span>
          </td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<style scoped>
.mapa > svg { display: block; width: 100%; max-width: 620px; margin: 16px auto; }
.uf { fill: var(--vp-c-bg-soft); stroke: var(--vp-c-text-3); stroke-width: 1; }
.uf.presente { fill: var(--vp-c-brand-soft); }
.ponto { stroke-width: 2; }
.ponto.em_uso { fill: var(--vp-c-brand-1); stroke: var(--vp-c-bg); }
.ponto.a_confirmar { fill: var(--vp-c-bg); stroke: var(--vp-c-brand-1); }
.mapa > svg .ponto { cursor: pointer; }
.mapa > svg .ponto:focus-visible, .ponto.escolhido { outline: none; stroke: var(--vp-c-text-1); }
.legenda { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px 24px; padding: 0; list-style: none; }
.legenda li { display: flex; align-items: center; gap: 6px; margin: 0; }
.detalhe { min-height: 84px; text-align: center; }
.fonte { display: block; }
</style>
