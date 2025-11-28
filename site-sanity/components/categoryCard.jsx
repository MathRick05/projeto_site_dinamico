import Image from "next/image";

export default function CategoryCard({ data }) {
  return (
    <div className="cursor-pointer hover:scale-105 transition">
      <Image
        src={data.banner}
        width={300}
        height={200}
        alt="Categoria"
        className="rounded-lg shadow"
      />
      <h3 className="text-center text-lg font-semibold mt-3">
        {data.nome}
      </h3>
    </div>
  );
}
