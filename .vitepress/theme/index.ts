import DefaultTheme from "vitepress/theme";

import "./custom.css";
import "./nota-mono.css";
import "./docs-theme.css";
import Layout from "./Layout.vue";
import PromoVideo from "./PromoVideo.vue";

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }: { app: { component: (name: string, component: unknown) => void } }) {
    app.component("PromoVideo", PromoVideo);
  },
};
