export default {
  name: "produto",
  title: "Produto",
  type: "document",
  fields: [
    { name: "nome", type: "string", title: "Nome" },

    {
      name: "slug",
      type: "slug",
      title: "Slug",
      options: {
        source: "nome",
        maxLength: 120,
      },
    },

    { name: "descricao", type: "text", title: "Descrição" },

    {
      name: "preco",
      type: "number",
      title: "Preço",
      validation: (Rule) => Rule.min(0),
    },

    {
      name: "precoPromo",
      type: "number",
      title: "Preço Promocional",
    },

    {
      name: "imagem",
      type: "image",
      title: "Imagem",
      options: { hotspot: true },
    },

    {
      name: "categoria",
      title: "Categoria",
      type: "reference",
      to: [{ type: "categoria" }],
    },
  ],
};
