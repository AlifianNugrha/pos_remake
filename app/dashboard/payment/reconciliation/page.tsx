"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { CheckCircle2, AlertTriangle, Download, Calendar } from "lucide-react"

const reconciliationData = {
  date: "2024-01-15",
  totalTransactions: 127,
  totalAmount: 15750000,
  cashAmount: 4500000,
  digitalAmount: 11250000,
  reconciled: 125,
  pending: 2,
  discrepancies: 0,
}

const methodBreakdown = [
  { method: "QRIS", count: 45, amount: 5625000, percentage: 35.7 },
  { method: "E-Wallet", count: 38, amount: 4750000, percentage: 30.2 },
  { method: "Cash", count: 25, amount: 3125000, percentage: 19.8 },
  { method: "Debit Card", count: 15, amount: 1875000, percentage: 11.9 },
  { method: "Credit Card", count: 4, amount: 375000, percentage: 2.4 },
]

export default function ReconciliationPage() {
  const reconciliationRate = Math.round((reconciliationData.reconciled / reconciliationData.totalTransactions) * 100)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Rekonsiliasi Pembayaran</h1>
          <p className="text-muted-foreground">Verifikasi dan sesuaikan catatan pembayaran</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Calendar className="h-4 w-4 mr-2" />
            Pilih Tanggal
          </Button>
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Rekonsiliasi
          </Button>
        </div>
      </div>

      {/* Summary */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Transaksi</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{reconciliationData.totalTransactions}</div>
            <p className="text-xs text-muted-foreground">Hari ini</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Nilai</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Rp {reconciliationData.totalAmount.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Semua metode</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Terekonsiliasi</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-500">{reconciliationData.reconciled}</div>
            <p className="text-xs text-muted-foreground">Transaksi cocok</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-500">{reconciliationData.pending}</div>
            <p className="text-xs text-muted-foreground">Perlu review</p>
          </CardContent>
        </Card>
      </div>

      {/* Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Progress Rekonsiliasi</CardTitle>
          <CardDescription>Status verifikasi pembayaran hari ini</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">Tingkat Rekonsiliasi</span>
              <span className="text-muted-foreground">{reconciliationRate}%</span>
            </div>
            <Progress value={reconciliationRate} className="h-2" />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex items-center justify-between p-3 rounded-lg border">
              <div>
                <p className="text-sm font-medium">Pembayaran Cash</p>
                <p className="text-2xl font-bold">Rp {reconciliationData.cashAmount.toLocaleString()}</p>
              </div>
              <Badge variant="default">
                <CheckCircle2 className="h-3 w-3 mr-1" />
                Sesuai
              </Badge>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg border">
              <div>
                <p className="text-sm font-medium">Pembayaran Digital</p>
                <p className="text-2xl font-bold">Rp {reconciliationData.digitalAmount.toLocaleString()}</p>
              </div>
              <Badge variant="default">
                <CheckCircle2 className="h-3 w-3 mr-1" />
                Sesuai
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Method Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Breakdown per Metode Pembayaran</CardTitle>
          <CardDescription>Detail transaksi berdasarkan metode pembayaran</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {methodBreakdown.map((method) => (
              <div key={method.method} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{method.method}</span>
                    <Badge variant="outline">{method.count} transaksi</Badge>
                  </div>
                  <span className="font-semibold">Rp {method.amount.toLocaleString()}</span>
                </div>
                <Progress value={method.percentage} className="h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
