import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Kiram Airlines' },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <header className="relative z-10 flex items-center justify-between px-8 py-4 border-b border-white/10 bg-[#0b0e2a]/80 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <img
              src="/kiram-airlines-logo.png"
              alt="Kiram Airlines"
              className="h-12 w-12 rounded-full object-cover"
            />
            <div>
              <span className="text-xl font-black tracking-widest uppercase text-white">Kiram</span>
              <span className="block text-xs tracking-[0.3em] uppercase text-cyan-400 font-semibold -mt-1">Airlines</span>
            </div>
          </div>
          <nav className="flex items-center gap-6 text-sm text-slate-300">
            <a href="/" className="hover:text-cyan-400 transition-colors tracking-wide uppercase font-medium">Flights</a>
            <a href="#" className="hover:text-cyan-400 transition-colors tracking-wide uppercase font-medium">About</a>
            <a href="#" className="px-4 py-2 rounded-full bg-cyan-500 text-black font-bold hover:bg-cyan-400 transition-colors tracking-wide uppercase text-xs">
              Book Now
            </a>
          </nav>
        </header>
        <div id="root" className="relative z-1">
          {children}
        </div>
        <Scripts />
      </body>
    </html>
  )
}
