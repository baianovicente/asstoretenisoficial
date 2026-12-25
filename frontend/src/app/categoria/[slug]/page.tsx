"use client";

import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Filter, X } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { formatBRL } from "@/lib/format";
import { useProducts } from "@/lib/useProducts";

const TITLES: Record<string, string> = {
  masculino: "Masculino", feminino: "Feminino", lancamentos: "Lançamentos",
  promocoes: "Promoções", corrida: "Corrida", casual: "Casual", skate: "Skate", basquete: "Basquete"
};

export default function CategoryPage() {
  const params = useParams();
  const slug = String(params.slug).toLowerCase();
  const { products, loading } = useProducts();
  const [brands, setBrands] = useState<string[]>([]);
  const [sizes, setSizes] = useState<number[]>([]);
  const [sort, setSort] = useState("relevance");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let result = products.filter((p: any) => {
      const cat = (p.category || "").toLowerCase();
      const gen = (p.gender || "").toLowerCase();
      const sty = (p.style || "").toLowerCase();
      const matchesCategory = cat === slug || gen === slug || sty === slug;
      if (!matchesCategory) return false;
      if (brands.length > 0 && !brands.includes(p.brand)) return false;
      if (sizes.length > 0 && !(p.sizes || []).some((s: number) => sizes.includes(s))) return false;
      return true;
    });
    switch (sort) {
      case "price-asc": result.sort((a: any, b: any) => (Number(a.promoPrice || a.price) - Number(b.promoPrice || b.price))); break;
      case "price-desc": result.sort((a: any, b: any) => (Number(b.promoPrice || b.price) - Number(a.promoPrice || a.price))); break;
      case "newest": result.sort((a: any, b: any) => Number(b.isNew) - Number(a.isNew)); break;
    }
    return result;
  }, [products, slug, brands, sizes, sort]);

  return (
    <main className="min-h-screen bg-as-black text-white p-4 md:p-8">
      <Link href="/" className="inline-flex items-center gap-2 text-as-gray-light hover:text-white mb-6">
        <ArrowLeft size={18} /> Voltar
      </Link>
      <h1 className="text-2xl md:text-3xl font-black mb-6">
        {TITLES[slug] || slug}
      </h1>

      {loading ? (
        <div className="text-center text-as-gray-light py-16">Carregando...</div>
      ) : filtered.length === 0 ? (
        <div className="text-center text-as-gray-light py-16">Nenhum produto encontrado.</div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((p: any) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </main>
  );
}
