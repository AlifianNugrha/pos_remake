"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TrendingUp, DollarSign, ShoppingBag } from "lucide-react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"

const dailySales = [
  { date: "Sen", revenue: 4500000, transactions: 45 },
  { date: "Sel", revenue: 5200000, transactions: 52 },
  { date: "Rab", revenue: 4800000, transactions: 48 },
  { date: "Kam", revenue: 6100000, transactions: 61 },
  { date: "Jum", revenue: 7500000, transactions: 75 },
  { date: "Sab", revenue: 8200000, transactions: 82 },
  { date: "Min", revenue: 7800000, transactions: 78 },
]

const categoryData = [
  { name: "Makanan Utama", value: 45, amount: 8100000 },
  { name: "Minuman", value: 30, amount: 5400000 },
  { name: "Dessert", value: 15, amount: 2700000 },
  { name: "Snack", value: 10, amount: 1800000 },
]

const COLORS = ["hsl(var(--chart-1))", "hsl(var(--chart-2))", "hsl(var(--chart-3))", "hsl(var(--chart-4))"]

export default function SalesAnalyticsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Laporan Penjualan</h1>
        <p className="text-muted-foreground">Analisis detail performa penjualan</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenue Minggu Ini</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Rp 44.100.000</div>
            <div className="flex items-center text-xs text-emerald-600 font-medium">
              <TrendingUp className="h-3 w-3 mr-1" />
              +15.3% vs minggu lalu
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Transaksi</CardTitle>
            <ShoppingBag className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">441</div>
            <div className="flex items-center text-xs text-emerald-600 font-medium">
              <TrendingUp className="h-3 w-3 mr-1" />
              +8.2% vs minggu lalu
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rata-rata per Transaksi</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Rp 100.000</div>
            <div className="flex items-center text-xs text-emerald-600 font-medium">
              <TrendingUp className="h-3 w-3 mr-1" />
              +6.5% vs minggu lalu
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Hari Terbaik</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Sabtu</div>
            <p className="text-xs text-muted-foreground">Rp 8.2jt revenue</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <Tabs defaultValue="daily" className="space-y-4">
        <TabsList>
          <TabsTrigger value="daily">Penjualan Harian</TabsTrigger>
          <TabsTrigger value="category">Per Kategori</TabsTrigger>
        </TabsList>

        <TabsContent value="daily" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Trend Penjualan Mingguan</CardTitle>
              <CardDescription>Revenue dan jumlah transaksi 7 hari terakhir</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={dailySales}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip
                    formatter={(value: number, name: string) => [
                      name === "revenue" ? `Rp ${value.toLocaleString()}` : value,
                      name === "revenue" ? "Revenue" : "Transaksi",
                    ]}
                  />
                  <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="category" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Distribusi Kategori</CardTitle>
                <CardDescription>Proporsi penjualan per kategori</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Revenue per Kategori</CardTitle>
                <CardDescription>Total revenue berdasarkan kategori produk</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {categoryData.map((category, index) => (
                    <div key={category.name} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <div
                            className="h-3 w-3 rounded-full"
                            style={{ backgroundColor: COLORS[index % COLORS.length] }}
                          />
                          <span className="font-medium">{category.name}</span>
                        </div>
                        <span className="font-semibold">Rp {category.amount.toLocaleString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
