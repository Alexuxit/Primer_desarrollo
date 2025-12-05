export function Header() {
  return (
    <header className="border-b bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex h-14 items-center justify-between">
          <div className="flex items-center">
            <span className="text-2xl font-bold tracking-tight">Nomadear</span>
          </div>

          <nav className="flex items-center gap-10">
            <a href="#servicios" className="text-sm font-medium hover:text-primary transition-colors">
              Servicios
            </a>
            <a href="#nosotros" className="text-sm font-medium hover:text-primary transition-colors">
              Nosotros
            </a>
            <a href="#contacto" className="text-sm font-medium hover:text-primary transition-colors">
              Contacto
            </a>
          </nav>
        </div>
      </div>
    </header>
  )
}
