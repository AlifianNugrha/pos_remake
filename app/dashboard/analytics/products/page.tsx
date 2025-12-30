"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { TrendingUp, TrendingDown, Award } from "lucide-react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const topProducts = [
  { rank: 1, name: "Nasi Goreng Special", sold: 145, revenue: 5075000, trend: "up", trendValue: 12 },
  { rank: 2, name: "Ayam Bakar Madu", sold: 98, revenue: 4410000, trend: "up", trendValue: 8 },
  { rank: 3, name: "Sate Ayam", sold: 87, revenue: 3480000, trend: "down", trendValue: -3 },
  { rank: 4, name: "Es Teh Manis", sold: 234, revenue: 1872000, trend: "up", trendValue: 15 },
  { rank: 5, name: "Juice Alpukat", sold: 76, revenue: 1140000, trend: "up", trendValue: 5 },
]

const performanceData = topProducts.slice(0, 5).map((p) => ({
  name: p.name.split(" ").slice(0, 2).join(" "),
  revenue: p.revenue / 1000000,
}))

export default function ProductsAnalyticsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Performa Produk</h1>
        <p className="text-muted-foreground">Analisis penjualan produk terlaris</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Best Seller</CardTitle>
            <Award className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Nasi Goreng Special</div>
            <p className="text-xs text-muted-foreground">145 terjual minggu ini</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Item Terjual</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">640</div>
            <div className="flex items-center text-xs text-emerald-600 font-medium">
              <TrendingUp className="h-3 w-3 mr-1" />
              +11.5% vs minggu lalu
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenue dari Top 5</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Rp 15.977.000</div>
            <p className="text-xs text-muted-foreground">36% dari total revenue</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Trending Up</CardTitle>
            <TrendingUp className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-500">4</div>
            <p className="text-xs text-muted-foreground">Produk meningkat</p>
          </CardContent>
        </Card>
      </div>

      {/* Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Revenue Top 5 Produk</CardTitle>
          <CardDescription>Perbandingan revenue produk terlaris (dalam juta)</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value: number) => [`Rp ${value.toFixed(2)}jt`, "Revenue"]} />
              <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Top Products Table */}
      <Card>
        <CardHeader>
          <CardTitle>Top 5 Produk Terlaris</CardTitle>
          <CardDescription>Produk dengan performa terbaik minggu ini</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[60px]">Rank</TableHead>
                  <TableHead>Nama Produk</TableHead>
                  <TableHead>Terjual</TableHead>
                  <TableHead>Revenue</TableHead>
                  <TableHead>Trend</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topProducts.map((product) => (
                  <TableRow key={product.rank}>
                    <TableCell>
                      <div className="flex items-center justify-center">
                        {product.rank === 1 ? (
                          <Award className="h-6 w-6 text-yellow-500 fill-yellow-500" />
                        ) : (
                          <span className="text-lg font-bold text-muted-foreground">#{product.rank}</span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{product.name}</TableCell>
                    <TableCell className="font-semibold">{product.sold} items</TableCell>
                    <TableCell className="font-semibold">Rp {product.revenue.toLocaleString()}</TableCell>
                    <TableCell>
                      <Badge variant={product.trend === "up" ? "default" : "destructive"} className="gap-1">
                        {product.trend === "up" ? (
                          <TrendingUp className="h-3 w-3" />
                        ) : (
                          <TrendingDown className="h-3 w-3" />
                        )}
                        {Math.abs(product.trendValue)}%
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
