import { client } from "@/lib/sanity";
import Navbar from "@/components/navbar";
import Image from "next/image";

async function getProduto(slug) {
  return client.fetch(
    `*[_type == "produto" && slug.current == $slug][0]{
      nome,
      descricao,
      preco,
      precoPromo,
      "imagem": imagem.asset->url,
      "categoria": categoria->nome
    }`,
    { slug }
  );
}

export default async function ProdutoPage(props) {
  const { slug } = await props.params;
  const produto = await getProduto(slug);

  return (
    <main className="bg-[#F7F7F7] min-h-screen pb-20">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-16">

        <div>
          <Image
            src={produto.imagem}
            width={500}
            height={500}
            alt={produto.nome}
            className="rounded-2xl shadow-lg object-cover"
          />
        </div>

        <div className="flex flex-col justify-center">
          <h1 className="text-4xl font-bold text-gray-900">{produto.nome}</h1>

          <p className="text-gray-500 mt-2">Categoria: {produto.categoria}</p>

          <div className="mt-6">
            {produto.precoPromo ? (
              <>
                <p className="text-red-500 text-4xl font-bold">R$ {produto.precoPromo}</p>
                <p className="line-through text-gray-500">R$ {produto.preco}</p>
              </>
            ) : (
              <p className="text-gray-900 text-4xl font-bold">R$ {produto.preco}</p>
            )}
          </div>

          <button className="mt-8 px-10 py-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition w-fit">
            Comprar agora
          </button>

          <p className="mt-10 text-gray-600 leading-relaxed">
            {produto.descricao}
          </p>
        </div>

      </div>
    </main>
  );
}
