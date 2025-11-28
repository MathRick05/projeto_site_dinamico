export default {
  name: "categoria",
  title: "Categoria",
  type: "document",
  fields: [
    {
      name: "nome",
      type: "string",
      title: "Nome",
    },
    {
      name: "banner",
      type: "image",
      title: "Banner da Categoria",
      options: { hotspot: true },
    },
  ],
};
