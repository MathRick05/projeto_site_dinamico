import Image from "next/image";
import Link from "next/link";

export default function ProductCard({ data }) {
  if (!data.imagem || !data.slug?.current) return null;

  return (
    <Link href={`/produto/${data.slug.current}`}>
      <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-4 border border-gray-200">

        <Image
          src={data.imagem}
          width={300}
          height={300}
          alt={data.nome}
          className="rounded-lg object-cover w-full"
        />

        <h3 className="mt-4 font-semibold text-gray-900 truncate">
          {data.nome}
        </h3>

        <div className="mt-2">
          {data.precoPromo ? (
            <>
              <p className="text-red-500 font-bold">R$ {data.precoPromo}</p>
              <p className="line-through text-gray-500 text-sm">R$ {data.preco}</p>
            </>
          ) : (
            <p className="text-gray-800 font-bold">R$ {data.preco}</p>
          )}
        </div>

      </div>
    </Link>
  );
}
