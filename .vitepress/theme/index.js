import DefaultTheme from 'vitepress/theme';
import MapaEcidade from './MapaEcidade.vue';

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('MapaEcidade', MapaEcidade);
  },
};
