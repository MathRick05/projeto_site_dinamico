export default {
  name: "lojaSettings",
  title: "Configurações da Loja",
  type: "document",
  fields: [
    { name: "heroTitle", type: "string", title: "Título do Hero" },
    { name: "heroSubtitle", type: "text", title: "Subtítulo" },
    {
      name: "heroImage",
      type: "image",
      title: "Imagem Hero",
      options: { hotspot: true },
    },
  ],
};
