import Image from "next/image";
import { Star } from "lucide-react";

type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
  brand: string;
  description: string;
  image: string;
};

export default function ProductCard({
  product,
}: {
  product: Product;
}) {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-700 bg-slate-900/70 backdrop-blur-xl shadow-xl transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-cyan-500/20 hover:shadow-2xl">

      {/* Product Image */}
      <div className="relative h-56 w-full overflow-hidden bg-slate-800">

        <Image
          src={product.image}
          alt={product.name}
          fill
          unoptimized
          sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />

      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">

        <div className="flex items-start justify-between">

          <div>

            <h2 className="text-2xl font-bold text-white">
              {product.name}
            </h2>

            <p className="mt-1 text-cyan-400 font-medium">
              {product.brand}
            </p>

          </div>

          <div className="flex items-center gap-1 rounded-full bg-yellow-500/20 px-3 py-1">

            <Star
              size={15}
              fill="#FACC15"
              className="text-yellow-400"
            />

            <span className="text-sm font-medium text-yellow-300">
              4.8
            </span>

          </div>

        </div>

        <p className="mt-4 flex-1 text-sm leading-6 text-slate-300">
          {product.description}
        </p>

        <div className="mt-6 flex items-center justify-between">

          <span className="text-3xl font-bold text-green-400">
            ${product.price}
          </span>

          <span className="rounded-full bg-cyan-500/20 px-4 py-2 text-sm font-medium text-cyan-300">
            {product.category}
          </span>

        </div>

      </div>

    </div>
  );
}