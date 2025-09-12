// This file is processed by the scaffolder (Nunjucks). The placeholder below becomes the repo name.
const repoName = "{{ values.name }}";
const basePath = `/${repoName}`;

module.exports = {
  // produce a static export into ./out
  output: 'export',

  // ensures GitHub Pages serves correctly under https://<owner>.github.io/<repoName>/
  basePath,
  assetPrefix: basePath,

  images: {
    // disable Next's image optimization for static hosting
    unoptimized: true,
  },

  // ensures URLs end with /index.html for Pages compatibility
  trailingSlash: true,
};
