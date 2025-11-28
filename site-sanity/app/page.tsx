import { client } from "@/lib/sanity";
import Navbar from "@/components/navbar";
import Image from "next/image";
import ProductCard from "@/components/productCard";

async function getData() {
  const settingsQuery = `*[_type == "lojaSettings"][0]{
    heroTitle,
    heroSubtitle,
    "heroImage": heroImage.asset->url
  }`;

  const produtosQuery = `*[_type == "produto"][0...8]{
    nome,
    preco,
    precoPromo,
    "imagem": imagem.asset->url,
    slug
  }`;

  return {
    settings: await client.fetch(settingsQuery),
    produtos: await client.fetch(produtosQuery),
  };
}

export default async function Home() {
  const { settings, produtos } = await getData();

  return (
    <main className="bg-[#F7F7F7] min-h-screen">

      <Navbar />

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        <div>
          <h1 className="text-5xl font-bold text-gray-900">
            {settings.heroTitle}
          </h1>

          <p className="text-gray-600 mt-4 text-lg max-w-md">
            {settings.heroSubtitle}
          </p>

          <button className="mt-8 px-8 py-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition">
            Comprar agora
          </button>
        </div>

        <div className="flex justify-center">
          <Image
            src={settings.heroImage}
            width={450}
            height={450}
            alt="Hero"
            className="rounded-xl shadow-lg object-cover"
          />
        </div>

      </section>

      {/* PRODUTOS */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <h2 className="text-3xl text-gray-900 font-bold mb-8">Destaques</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {produtos.map((p, i) => (
            <ProductCard key={i} data={p} />
          ))}
        </div>
      </section>

    </main>
  );
}
