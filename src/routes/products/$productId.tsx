import { Link, createFileRoute } from '@tanstack/react-router'
import products from '../../data/products'

export const Route = createFileRoute('/products/$productId')({
  component: RouteComponent,
  loader: async ({ params }) => {
    const product = products.find(
      (product) => product.id === +params.productId,
    )
    if (!product) {
      throw new Error('Flight not found')
    }
    return product
  },
})

function RouteComponent() {
  const product = Route.useLoaderData()

  return (
    <div className="max-w-6xl mx-auto px-5 py-10">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors mb-8 text-sm uppercase tracking-widest font-semibold"
      >
        &larr; All Flights
      </Link>

      <div className="flex flex-col md:flex-row gap-10">
        <div className="w-full md:w-[55%]">
          <div className="rounded-2xl overflow-hidden border border-white/10 ring-1 ring-cyan-500/20">
            <img
              src={product.image}
              alt={product.name}
              className="w-full rounded-2xl object-cover opacity-90"
            />
          </div>
        </div>

        <div className="w-full md:w-[45%] flex flex-col justify-center">
          <p className="text-cyan-400 text-xs uppercase tracking-[0.3em] font-semibold mb-2">Flight Route</p>
          <h1 className="text-4xl font-black mb-4 text-white leading-tight">{product.name}</h1>
          <p className="mb-8 leading-relaxed text-slate-400">{product.description}</p>

          <div className="rounded-2xl p-6 border border-white/10 bg-white/5 backdrop-blur-sm mb-6">
            <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">Starting from</p>
            <div className="text-3xl font-black text-white">
              ${product.price.toLocaleString()}
            </div>
          </div>

          <button className="w-full py-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-black text-sm hover:from-cyan-400 hover:to-blue-500 transition-all uppercase tracking-widest shadow-lg shadow-cyan-500/20">
            Book This Flight
          </button>
        </div>
      </div>
    </div>
  )
}
