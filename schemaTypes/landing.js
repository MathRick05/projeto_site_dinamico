export default {
  name: 'landingPage',
  title: 'Landing Page',
  type: 'document',
  fields: [
    {
      name: 'heroTitle',
      title: 'Título do Hero',
      type: 'string',
    },
    {
      name: 'heroSubtitle',
      title: 'Subtítulo do Hero',
      type: 'text',
    },
    {
      name: 'heroImage',
      title: 'Imagem do Hero',
      type: 'image',
      options: { hotspot: true },
    },

    // FEATURES
    {
      name: 'features',
      title: 'Seções de Features',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', type: 'string', title: 'Título' },
            { name: 'description', type: 'text', title: 'Descrição' },
            { name: 'icon', type: 'string', title: 'Ícone (Heroicons nome)' },
          ],
        },
      ],
    },

    // CTA
    {
      name: 'ctaText',
      title: 'Texto da CTA',
      type: 'string',
    },
    {
      name: 'ctaButton',
      title: 'Texto do Botão CTA',
      type: 'string',
    },
  ],
};
