import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Store, ChefHat, Package, CreditCard, BarChart3, Users, ArrowRight, Sparkles } from "lucide-react"

export default function HomePage() {
  const features = [
    {
      icon: Store,
      title: "POS Kasir",
      description: "Interface touchscreen modern dengan manajemen meja & takeaway",
      href: "/dashboard/pos",
      color: "text-primary",
    },
    {
      icon: ChefHat,
      title: "Kitchen Display",
      description: "Real-time order tracking untuk dapur dengan priority system",
      href: "/dashboard/kitchen",
      color: "text-chart-2",
    },
    {
      icon: Package,
      title: "Inventory",
      description: "Stok otomatis, alert reorder, supplier management",
      href: "/dashboard/inventory",
      color: "text-chart-3",
    },
    {
      icon: CreditCard,
      title: "Payment Gateway",
      description: "QRIS, Transfer Bank, E-wallet, Cash, Split Bill",
      href: "/dashboard/payment",
      color: "text-chart-4",
    },
    {
      icon: BarChart3,
      title: "Analytics & AI",
      description: "Dashboard real-time, prediksi penjualan, profit analysis",
      href: "/dashboard/analytics",
      color: "text-chart-5",
    },
    {
      icon: Users,
      title: "CRM & Loyalty",
      description: "Member points, voucher, promosi, WhatsApp broadcast",
      href: "/dashboard/crm",
      color: "text-primary",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-background">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Sistem POS All-in-One</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-balance">
            RestoPOS
            <span className="block text-primary mt-2">Profesional</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Platform lengkap untuk mengelola restoran Anda dengan teknologi modern, dari kasir hingga analytics AI
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link href="/dashboard/pos">
              <Button size="lg" className="gap-2">
                Mulai POS
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button size="lg" variant="outline" className="gap-2 bg-transparent">
                Dashboard Admin
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <Link key={feature.href} href={feature.href}>
                <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div
                        className={`p-3 bg-accent rounded-lg ${feature.color} group-hover:scale-110 transition-transform`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                    <CardDescription className="text-base">{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            )
          })}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="pt-6 text-center">
              <div className="text-3xl font-bold text-primary mb-1">100+</div>
              <div className="text-sm text-muted-foreground">Fitur Lengkap</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <div className="text-3xl font-bold text-chart-2 mb-1">24/7</div>
              <div className="text-sm text-muted-foreground">Support Ready</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <div className="text-3xl font-bold text-chart-3 mb-1">Real-time</div>
              <div className="text-sm text-muted-foreground">Sync Data</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <div className="text-3xl font-bold text-chart-4 mb-1">Cloud</div>
              <div className="text-sm text-muted-foreground">Based System</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
