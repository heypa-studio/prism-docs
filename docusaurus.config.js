
export default {
  title: 'PRISM Documentation',
  tagline: 'Official documentation for PRISM Shopify themes',

  url: 'https://heypa-studio.github.io',
  baseUrl: '/prism-docs/',

  organizationName: 'heypa-studio',
  projectName: 'prism-docs',

  onBrokenLinks: 'throw',

  markdown: {
    format: 'detect',
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.js',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      },
    ],
  ],

  themeConfig: {
    navbar: {
      title: 'PRISM',
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Documentation',
        },
        {
          href: 'https://github.com/heypa-studio/prism-docs',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      copyright: 'PRISM Urban Creative · Created by heypa',
    },
  },
};
