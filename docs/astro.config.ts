// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightThemeBlack from '@hecatron/starlight-theme-black'
import starlightAutoDrafts from 'starlight-auto-drafts';
import { generateSidebarGroups } from './src/sidebar_grps.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://htronic-templates.github.io/docs-tpl-astro/',
  base: '/docs-tpl-astro',
  integrations: [
    starlight({
      title: 'Template Docs Page',
       logo: {
        dark: './src/assets/logo-dark.svg',
        light: './src/assets/logo-light.svg',
        alt: 'Template Docs Page',
      },
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/htronic-templates/docs-tpl-astro' }],
      customCss: [
        './src/styles/themes/theme-deep-purple.css',
      ],
      editLink: {
        baseUrl: 'https://github.com/htronic-templates/docs-tpl-astro/edit/master/docs/',
      },
      plugins: [
        starlightThemeBlack({
          navLinks: [
            'topic1',
            {
              label: 'API',
              link: '/api',
            },
          ],
        }),
        starlightAutoDrafts(),
      ],
    }),
  ],
});
