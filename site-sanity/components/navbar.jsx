import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <Link href="/" className="text-2xl font-bold text-gray-900 hover:opacity-80">
          Minha Loja
        </Link>

        <div className="flex gap-8 text-gray-600 font-medium">
          <Link href="/" className="hover:text-gray-900">Home</Link>
          <Link href="/produtos" className="hover:text-gray-900">Produtos</Link>
          <Link href="/contato" className="hover:text-gray-900">Contato</Link>
        </div>

      </div>
    </nav>
  );
}

