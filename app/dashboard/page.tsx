import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  BarChart3,
  Store,
  Package,
  Users,
  TrendingUp,
  Clock,
  AlertTriangle,
  CheckCircle,
  DollarSign,
} from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  return (
    <div className="flex flex-col h-full bg-background">
      <div className="border-b bg-card sticky top-0 z-10">
        <div className="px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Dashboard</h1>
              <p className="text-muted-foreground mt-1">Selamat datang kembali, Admin Resto</p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="gap-2 text-sm px-3 py-1.5">
                <Clock className="h-3.5 w-3.5" />
                {new Date().toLocaleDateString("id-ID", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        <div className="p-8 space-y-8">
          {/* Quick Stats */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Statistik Hari Ini</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="border-2">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <DollarSign className="h-6 w-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 border-0">
                      +12.5%
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">Pendapatan Hari Ini</p>
                  <p className="text-3xl font-bold">Rp 4.8M</p>
                  <p className="text-xs text-muted-foreground mt-2">Target: Rp 5M</p>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="p-3 bg-chart-2/10 rounded-lg">
                      <Store className="h-6 w-6 text-chart-2" />
                    </div>
                    <Badge variant="secondary" className="bg-blue-500/10 text-blue-600 border-0">
                      Live
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">Order Aktif</p>
                  <p className="text-3xl font-bold">24</p>
                  <p className="text-xs text-muted-foreground mt-2">8 pending, 16 cooking</p>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="p-3 bg-warning/10 rounded-lg">
                      <Package className="h-6 w-6 text-warning" />
                    </div>
                    <Badge variant="secondary" className="bg-amber-500/10 text-amber-600 border-0">
                      Alert
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">Stok Menipis</p>
                  <p className="text-3xl font-bold text-warning">5</p>
                  <p className="text-xs text-muted-foreground mt-2">Perlu restock segera</p>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="p-3 bg-chart-5/10 rounded-lg">
                      <Users className="h-6 w-6 text-chart-5" />
                    </div>
                    <Badge variant="secondary" className="bg-purple-500/10 text-purple-600 border-0">
                      +89
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">Total Members</p>
                  <p className="text-3xl font-bold">1,247</p>
                  <p className="text-xs text-muted-foreground mt-2">Member bulan ini</p>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Recent Orders */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Store className="h-5 w-5" />
                  Order Terbaru
                </CardTitle>
                <CardDescription>Order yang masuk dalam 30 menit terakhir</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { id: "#ORD-1234", table: "Meja 5", status: "cooking", time: "2 menit lalu", total: "Rp 245K" },
                    { id: "#ORD-1233", table: "Meja 12", status: "ready", time: "8 menit lalu", total: "Rp 180K" },
                    { id: "#ORD-1232", table: "Takeaway", status: "completed", time: "15 menit lalu", total: "Rp 95K" },
                    { id: "#ORD-1231", table: "Meja 3", status: "cooking", time: "22 menit lalu", total: "Rp 320K" },
                  ].map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-accent rounded">
                          <Store className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="font-medium text-sm">{order.id}</p>
                          <p className="text-xs text-muted-foreground">{order.table}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <p className="font-semibold text-sm">{order.total}</p>
                          <p className="text-xs text-muted-foreground">{order.time}</p>
                        </div>
                        <Badge
                          variant={
                            order.status === "completed"
                              ? "default"
                              : order.status === "ready"
                                ? "secondary"
                                : "outline"
                          }
                          className={
                            order.status === "cooking"
                              ? "bg-amber-500/10 text-amber-600 border-amber-200"
                              : order.status === "ready"
                                ? "bg-emerald-500/10 text-emerald-600 border-emerald-200"
                                : ""
                          }
                        >
                          {order.status === "completed" ? "Selesai" : order.status === "ready" ? "Siap" : "Dimasak"}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
                <Link href="/dashboard/transactions">
                  <Button variant="outline" className="w-full mt-4 bg-transparent">
                    Lihat Semua Transaksi
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Quick Actions & Alerts */}
            <div className="space-y-6">
              {/* Alerts */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-warning" />
                    Notifikasi & Alert
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 p-3 bg-warning/5 border border-warning/20 rounded-lg">
                      <AlertTriangle className="h-4 w-4 text-warning mt-0.5" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">5 item stok menipis</p>
                        <p className="text-xs text-muted-foreground">Segera lakukan restock</p>
                      </div>
                      <Link href="/inventory">
                        <Button size="sm" variant="outline" className="bg-transparent">
                          Lihat
                        </Button>
                      </Link>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-chart-2/5 border border-chart-2/20 rounded-lg">
                      <CheckCircle className="h-4 w-4 text-chart-2 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">3 reservasi hari ini</p>
                        <p className="text-xs text-muted-foreground">Meja 8, 10, 15 - malam hari</p>
                      </div>
                      <Link href="/dashboard/reservations">
                        <Button size="sm" variant="outline" className="bg-transparent">
                          Lihat
                        </Button>
                      </Link>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-primary/5 border border-primary/20 rounded-lg">
                      <TrendingUp className="h-4 w-4 text-primary mt-0.5" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">Penjualan naik 12.5%</p>
                        <p className="text-xs text-muted-foreground">Dibanding minggu lalu</p>
                      </div>
                      <Link href="/analytics">
                        <Button size="sm" variant="outline" className="bg-transparent">
                          Detail
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Top Products */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Produk Terlaris Hari Ini
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { name: "Nasi Goreng Spesial", sold: 45, revenue: "Rp 1.57M" },
                      { name: "Ayam Bakar", sold: 38, revenue: "Rp 1.71M" },
                      { name: "Es Teh Manis", sold: 89, revenue: "Rp 712K" },
                      { name: "Jus Alpukat", sold: 32, revenue: "Rp 576K" },
                    ].map((product, index) => (
                      <div key={product.name} className="flex items-center gap-3">
                        <div className="flex items-center justify-center h-8 w-8 rounded-full bg-primary/10 text-primary font-semibold text-sm">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-sm">{product.name}</p>
                          <p className="text-xs text-muted-foreground">{product.sold} terjual</p>
                        </div>
                        <p className="font-semibold text-sm">{product.revenue}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4">Akses Cepat</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: Store, title: "Buka POS", href: "/pos", color: "text-primary", bg: "bg-primary/10" },
                {
                  icon: Package,
                  title: "Cek Inventory",
                  href: "/inventory",
                  color: "text-chart-3",
                  bg: "bg-chart-3/10",
                },
                {
                  icon: BarChart3,
                  title: "Lihat Laporan",
                  href: "/analytics",
                  color: "text-chart-5",
                  bg: "bg-chart-5/10",
                },
                { icon: Users, title: "Kelola Member", href: "/crm", color: "text-chart-2", bg: "bg-chart-2/10" },
              ].map((module) => {
                const Icon = module.icon
                return (
                  <Link key={module.href} href={module.href}>
                    <Card className="hover:shadow-lg transition-all cursor-pointer group">
                      <CardContent className="pt-6">
                        <div
                          className={`p-4 ${module.bg} rounded-lg w-fit mb-3 group-hover:scale-110 transition-transform`}
                        >
                          <Icon className={`h-6 w-6 ${module.color}`} />
                        </div>
                        <p className="font-semibold">{module.title}</p>
                      </CardContent>
                    </Card>
                  </Link>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
