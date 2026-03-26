import { Link, createFileRoute } from '@tanstack/react-router'
import products from '@/data/products'

export const Route = createFileRoute('/')({
  component: ProductsIndex,
})

function ProductsIndex() {
  return (
    <div className="px-5 py-10">
      {/* Hero */}
      <div className="text-center mb-20 max-w-3xl mx-auto">
        <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm font-semibold mb-3">Where Will You Fly Next?</p>
        <h1 className="text-5xl font-black mb-5 text-white leading-tight">
          Explore the <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Universe</span>
        </h1>
        <p className="text-slate-400 text-lg leading-relaxed">
          Kiram Airlines offers humanity's most extraordinary flight experiences — from sub-orbital hops to interplanetary expeditions.
        </p>
      </div>

      {/* Flight listings */}
      <div className="max-w-7xl mx-auto">
        {products.map((product, index) => (
          <div
            key={product.id}
            className={`flex flex-col md:flex-row items-stretch gap-8 mb-24 ${
              index % 2 === 1 ? 'md:flex-row-reverse' : ''
            }`}
          >
            <div className="w-full md:w-[60%]">
              <Link
                to="/products/$productId"
                params={{ productId: product.id.toString() }}
                className="block"
              >
                <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 ring-1 ring-cyan-500/20 hover:ring-cyan-500/50 transition-all duration-300">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-300"
                  />
                </div>
              </Link>
            </div>

            <div className="w-full md:w-[50%] md:my-12">
              <div className="rounded-2xl p-8 border border-white/10 bg-white/5 backdrop-blur-sm h-full flex flex-col justify-center">
                <p className="text-cyan-400 text-xs uppercase tracking-[0.25em] font-semibold mb-2">Flight Route</p>
                <h2 className="text-2xl font-bold mb-3 text-white">{product.name}</h2>
                <p className="mb-6 leading-relaxed text-slate-400">
                  {product.shortDescription}
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">Starting from</p>
                    <div className="text-2xl font-black text-white">
                      ${product.price.toLocaleString()}
                    </div>
                  </div>
                  <Link
                    to="/products/$productId"
                    params={{ productId: product.id.toString() }}
                    className="px-5 py-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-sm hover:from-cyan-400 hover:to-blue-500 transition-all uppercase tracking-wide"
                  >
                    View Flight
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
