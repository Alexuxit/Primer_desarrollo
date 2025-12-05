export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 lg:px-8 py-8">
        <div className="flex flex-col items-center justify-center gap-4 text-center">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm text-muted-foreground">
            <a href="mailto:info@nomadear.com" className="hover:text-primary transition-colors">
              info@nomadear.com
            </a>
            <a href="tel:+525512345678" className="hover:text-primary transition-colors">
              +52 55 1234 5678
            </a>
            <span>Ciudad de México</span>
          </div>

          <p className="text-xs text-muted-foreground">nomadear 2025. All rights reserved</p>
        </div>
      </div>
    </footer>
  )
}
