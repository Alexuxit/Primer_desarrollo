import { RegisterForm } from "@/components/register-form"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Header />
      <main className="py-20 flex items-center justify-center p-4 lg:p-8 bg-gradient-to-br from-background via-accent/20 to-background">
        <div className="w-full max-w-7xl grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-16 items-center">
          <div className="space-y-8 text-center lg:text-left">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance leading-tight">
                Transformamos <span className="text-primary">ideas</span> en{" "}
                <span className="text-primary">experiencias</span>
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground text-pretty max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Expertos en producción de eventos, diseño de espacios comerciales y contenidos de comunicación que
                conectan con tu audiencia
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-8 pt-6">
              <div className="flex flex-col items-center lg:items-start gap-3">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-1 bg-primary rounded-full" />
                  <svg className="w-7 h-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                </div>
                <div className="space-y-1 text-center lg:text-left">
                  <p className="font-semibold text-base">Arquitectura</p>
                  <p className="text-sm text-muted-foreground">Espacios que inspiran</p>
                </div>
              </div>

              <div className="flex flex-col items-center lg:items-start gap-3">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-1 bg-primary rounded-full" />
                  <svg className="w-7 h-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div className="space-y-1 text-center lg:text-left">
                  <p className="font-semibold text-base">Eventos</p>
                  <p className="text-sm text-muted-foreground">Experiencias memorables</p>
                </div>
              </div>

              <div className="flex flex-col items-center lg:items-start gap-3">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-1 bg-primary rounded-full" />
                  <svg className="w-7 h-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"
                    />
                  </svg>
                </div>
                <div className="space-y-1 text-center lg:text-left">
                  <p className="font-semibold text-base">Comunicación</p>
                  <p className="text-sm text-muted-foreground">Contenido efectivo</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Register form */}
          <div className="w-full">
            <RegisterForm />
          </div>
        </div>
      </main>
      <div className="mt-16">
        <Footer />
      </div>
    </>
  )
}
