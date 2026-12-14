// The public Kevin docs, built with Starlight and served by GitHub Pages.
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://kevin-the-llm.github.io',
  integrations: [
    starlight({
      title: 'Kevin',
      description: 'Docs for Kevin, a self-hosted AI assistant for a household.',
      logo: { src: './src/assets/kevin-icon.png', alt: 'Kevin' },
      favicon: '/favicon.png',
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/kevin-the-llm' }],
      editLink: { baseUrl: 'https://github.com/kevin-the-llm/kevin-the-llm.github.io/edit/main/' },
      customCss: [
        '@fontsource-variable/nunito',
        '@fontsource/jetbrains-mono/400.css',
        './src/styles/kevin.css',
      ],
      sidebar: [
        { label: 'Get started', items: [{ autogenerate: { directory: 'start' } }] },
        { label: 'Configure', items: [{ autogenerate: { directory: 'configure' } }] },
        { label: 'Apps', items: [{ autogenerate: { directory: 'apps' } }] },
        { label: 'Reference', items: [{ autogenerate: { directory: 'reference' } }] },
        { label: 'Project', items: [{ autogenerate: { directory: 'project' } }] },
      ],
    }),
  ],
});
