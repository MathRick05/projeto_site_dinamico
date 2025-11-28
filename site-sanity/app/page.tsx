import { client } from "@/lib/sanity";
import Image from "next/image";
import { CheckCircleIcon } from "@heroicons/react/24/outline";

async function getData() {
  const query = `*[_type == "landingPage"][0]{
    heroTitle,
    heroSubtitle,
    "heroImageUrl": heroImage.asset->url,
    features[]{
      title,
      description,
      icon
    },
    ctaText,
    ctaButton
  }`;

  return await client.fetch(query);
}

export default async function Home() {
  const data = await getData();

  return (
    <main className="min-h-screen bg-gray-50 text-gray-800">

      {/* HERO */}
      <section className="flex flex-col-reverse md:flex-row items-center justify-between px-10 py-20 max-w-7xl mx-auto">
        
        {/* Text */}
        <div className="flex-1 space-y-6">
          <h1 className="text-5xl font-bold leading-tight">
            {data.heroTitle}
          </h1>

          <p className="text-lg text-gray-600 max-w-lg">
            {data.heroSubtitle}
          </p>

          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition">
            {data.ctaButton}
          </button>
        </div>

        {/* Image */}
        {data.heroImageUrl && (
          <div className="flex-1 flex justify-center mb-10 md:mb-0">
            <Image
              src={data.heroImageUrl}
              alt="Hero"
              width={500}
              height={500}
              className="rounded-xl shadow-lg object-cover"
            />
          </div>
        )}
      </section>

      {/* FEATURES */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-10">
          <h2 className="text-4xl font-bold text-center mb-12">
            Por que escolher a gente?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {data.features?.map((item, index) => (
              <div key={index} className="bg-gray-100 p-6 rounded-xl shadow">
                <CheckCircleIcon className="h-10 w-10 text-blue-600" />

                <h3 className="text-xl font-bold mt-4">{item.title}</h3>
                <p className="text-gray-600 mt-2">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-20 text-center bg-blue-600 text-white">
        <h2 className="text-3xl font-bold mb-6">
          {data.ctaText}
        </h2>

        <button className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold shadow hover:bg-gray-200 transition">
          {data.ctaButton}
        </button>
      </section>

      {/* FOOTER */}
      <footer className="py-6 text-center text-gray-600 bg-gray-100">
        © {new Date().getFullYear()} — Landing Page criada com Sanity + Next.js
      </footer>

    </main>
  );
}
