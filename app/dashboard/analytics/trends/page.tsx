"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, AlertCircle, Zap } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const forecastData = [
  { week: "W1", actual: 42000000, forecast: null },
  { week: "W2", actual: 45000000, forecast: null },
  { week: "W3", actual: 48000000, forecast: null },
  { week: "W4", actual: 44000000, forecast: null },
  { week: "W5", actual: null, forecast: 47000000 },
  { week: "W6", actual: null, forecast: 50000000 },
  { week: "W7", actual: null, forecast: 52000000 },
  { week: "W8", actual: null, forecast: 54000000 },
]

const insights = [
  {
    type: "positive",
    title: "Pertumbuhan Konsisten",
    description: "Revenue meningkat 12% dalam 4 minggu terakhir",
    icon: TrendingUp,
    color: "text-emerald-500",
  },
  {
    type: "warning",
    title: "Stok Rendah Produk Populer",
    description: "Nasi Goreng Special perlu restock dalam 2 hari",
    icon: AlertCircle,
    color: "text-yellow-500",
  },
  {
    type: "positive",
    title: "Peak Hour Identified",
    description: "Jam sibuk: 12:00-14:00 dan 18:00-20:00",
    icon: Zap,
    color: "text-blue-500",
  },
  {
    type: "negative",
    title: "Penurunan Penjualan Dessert",
    description: "Kategori dessert turun 8% minggu ini",
    icon: TrendingDown,
    color: "text-red-500",
  },
]

export default function TrendsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Trend & Prediksi</h1>
        <p className="text-muted-foreground">AI-powered insights dan forecast penjualan</p>
      </div>

      {/* Forecast Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Prediksi Revenue 4 Minggu Ke Depan</CardTitle>
          <CardDescription>Berdasarkan analisis data historis dan trend musiman</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={forecastData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip formatter={(value: number) => [`Rp ${(value / 1000000).toFixed(1)}jt`, ""]} />
              <Line
                type="monotone"
                dataKey="actual"
                stroke="hsl(var(--primary))"
                strokeWidth={3}
                dot={{ fill: "hsl(var(--primary))", r: 6 }}
                name="Aktual"
              />
              <Line
                type="monotone"
                dataKey="forecast"
                stroke="hsl(var(--primary))"
                strokeWidth={3}
                strokeDasharray="5 5"
                dot={{ fill: "hsl(var(--primary))", r: 6 }}
                name="Prediksi"
              />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex items-center justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="h-3 w-8 rounded bg-primary" />
              <span className="text-sm text-muted-foreground">Data Aktual</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-8 rounded border-2 border-primary border-dashed" />
              <span className="text-sm text-muted-foreground">Prediksi AI</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* AI Insights */}
      <Card>
        <CardHeader>
          <CardTitle>AI Insights & Rekomendasi</CardTitle>
          <CardDescription>Insight otomatis berdasarkan analisis data</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            {insights.map((insight, index) => {
              const Icon = insight.icon
              return (
                <div key={index} className="flex gap-4 p-4 rounded-lg border">
                  <div className={`h-10 w-10 rounded-full bg-accent flex items-center justify-center shrink-0`}>
                    <Icon className={`h-5 w-5 ${insight.color}`} />
                  </div>
                  <div className="flex-1 space-y-1">
                    <h4 className="font-semibold">{insight.title}</h4>
                    <p className="text-sm text-muted-foreground">{insight.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Predictions */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Prediksi Minggu Depan</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">Rp 47jt</div>
            <div className="flex items-center gap-2 mt-2">
              <Badge variant="default" className="gap-1">
                <TrendingUp className="h-3 w-3" />
                +6.8%
              </Badge>
              <span className="text-sm text-muted-foreground">vs minggu ini</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Confidence Level</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-emerald-500">87%</div>
            <p className="text-sm text-muted-foreground mt-2">Tingkat kepercayaan prediksi</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Best Day Prediction</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">Sabtu</div>
            <p className="text-sm text-muted-foreground mt-2">Estimasi revenue: Rp 8.5jt</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
