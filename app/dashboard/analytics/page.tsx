"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BarChart3, TrendingUp, DollarSign, ShoppingBag, Users, Home, Download, Calendar } from "lucide-react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon">
                <Home className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold flex items-center gap-2">
                <BarChart3 className="h-6 w-6 text-primary" />
                Analytics & Reporting
              </h1>
              <p className="text-sm text-muted-foreground">Dashboard & insights bisnis</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="gap-2 bg-transparent">
              <Calendar className="h-4 w-4" />
              Hari Ini
            </Button>
            <Button variant="outline" className="gap-2 bg-transparent">
              <Download className="h-4 w-4" />
              Export
            </Button>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Key Metrics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center justify-between">
                Pendapatan Hari Ini
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardDescription>
              <CardTitle className="text-3xl">Rp 4.8M</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xs text-success flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                +12.5% dari kemarin
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center justify-between">
                Total Transaksi
                <ShoppingBag className="h-4 w-4 text-muted-foreground" />
              </CardDescription>
              <CardTitle className="text-3xl">127</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xs text-success flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                +8.2% dari kemarin
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center justify-between">
                Rata-rata Bill
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardDescription>
              <CardTitle className="text-3xl">Rp 38K</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xs text-muted-foreground">Per transaksi</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center justify-between">
                Customer Baru
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardDescription>
              <CardTitle className="text-3xl">23</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xs text-success flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                +15% dari kemarin
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Penjualan Mingguan</CardTitle>
              <CardDescription>7 hari terakhir</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-end justify-between gap-2">
                {[65, 70, 55, 80, 75, 90, 85].map((height, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2">
                    <div
                      className="w-full bg-primary rounded-t transition-all hover:opacity-80"
                      style={{ height: `${height}%` }}
                    />
                    <span className="text-xs text-muted-foreground">
                      {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"][i]}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Menu Terlaris</CardTitle>
              <CardDescription>Top 5 produk</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { name: "Nasi Goreng Spesial", sales: 145, revenue: 5075000 },
                { name: "Ayam Bakar", sales: 98, revenue: 4410000 },
                { name: "Kopi Latte", sales: 203, revenue: 5075000 },
                { name: "Jus Alpukat", sales: 87, revenue: 1566000 },
                { name: "Mie Goreng", sales: 76, revenue: 2280000 },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Badge variant="secondary">{i + 1}</Badge>
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-muted-foreground">{item.sales} terjual</p>
                    </div>
                  </div>
                  <p className="font-semibold">Rp {(item.revenue / 1000).toFixed(0)}K</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Additional Insights */}
        <div className="grid lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Metode Pembayaran</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { method: "QRIS", percentage: 45, amount: "Rp 2.16M" },
                { method: "Cash", percentage: 30, amount: "Rp 1.44M" },
                { method: "E-wallet", percentage: 25, amount: "Rp 1.2M" },
              ].map((item, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{item.method}</span>
                    <span className="text-muted-foreground">{item.percentage}%</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: `${item.percentage}%` }} />
                  </div>
                  <p className="text-xs text-muted-foreground">{item.amount}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Peak Hours</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { time: "12:00 - 14:00", orders: 45, label: "Lunch" },
                { time: "18:00 - 20:00", orders: 38, label: "Dinner" },
                { time: "15:00 - 17:00", orders: 22, label: "Afternoon" },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-accent rounded-lg">
                  <div>
                    <p className="font-medium">{item.time}</p>
                    <p className="text-xs text-muted-foreground">{item.label}</p>
                  </div>
                  <Badge variant="secondary">{item.orders} orders</Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Customer Insights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 bg-accent rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Member Aktif</p>
                <p className="text-2xl font-bold">1,247</p>
                <p className="text-xs text-success">+89 bulan ini</p>
              </div>
              <div className="p-3 bg-accent rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Repeat Rate</p>
                <p className="text-2xl font-bold">67%</p>
                <p className="text-xs text-success">+5% dari bulan lalu</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
