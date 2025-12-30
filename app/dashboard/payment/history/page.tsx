"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CheckCircle2, CreditCard, Smartphone, Banknote, QrCode } from "lucide-react"

const paymentHistory = [
  {
    id: "PAY-001",
    date: "2024-01-15 14:30",
    transactionId: "TRX-125",
    method: "QRIS",
    amount: 185000,
    status: "success",
    provider: "GoPay",
  },
  {
    id: "PAY-002",
    date: "2024-01-15 14:25",
    transactionId: "TRX-124",
    method: "Cash",
    amount: 75000,
    status: "success",
    provider: "-",
  },
  {
    id: "PAY-003",
    date: "2024-01-15 14:20",
    transactionId: "TRX-123",
    method: "E-Wallet",
    amount: 320000,
    status: "success",
    provider: "OVO",
  },
  {
    id: "PAY-004",
    date: "2024-01-15 14:15",
    transactionId: "TRX-122",
    method: "Debit Card",
    amount: 125000,
    status: "success",
    provider: "BCA",
  },
]

const methodIcons = {
  QRIS: QrCode,
  Cash: Banknote,
  "E-Wallet": Smartphone,
  "Debit Card": CreditCard,
  "Credit Card": CreditCard,
}

export default function PaymentHistoryPage() {
  const totalAmount = paymentHistory.reduce((sum, p) => sum + p.amount, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Riwayat Pembayaran</h1>
        <p className="text-muted-foreground">Detail semua transaksi pembayaran</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Transaksi</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{paymentHistory.length}</div>
            <p className="text-xs text-muted-foreground">Hari ini</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Nilai</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Rp {totalAmount.toLocaleString()}</div>
            <p className="text-xs text-emerald-600 font-medium">Semua berhasil</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Metode Terpopuler</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">QRIS</div>
            <p className="text-xs text-muted-foreground">45% transaksi</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-500">100%</div>
            <p className="text-xs text-muted-foreground">Semua berhasil</p>
          </CardContent>
        </Card>
      </div>

      {/* Payment Table */}
      <Card>
        <CardHeader>
          <CardTitle>Daftar Pembayaran</CardTitle>
          <CardDescription>Riwayat lengkap semua pembayaran</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID Pembayaran</TableHead>
                  <TableHead>Waktu</TableHead>
                  <TableHead>ID Transaksi</TableHead>
                  <TableHead>Metode</TableHead>
                  <TableHead>Provider</TableHead>
                  <TableHead>Jumlah</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paymentHistory.map((payment) => {
                  const MethodIcon = methodIcons[payment.method as keyof typeof methodIcons]
                  return (
                    <TableRow key={payment.id}>
                      <TableCell className="font-medium">{payment.id}</TableCell>
                      <TableCell className="text-sm">{payment.date}</TableCell>
                      <TableCell>{payment.transactionId}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <MethodIcon className="h-4 w-4 text-muted-foreground" />
                          <span>{payment.method}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {payment.provider !== "-" ? <Badge variant="outline">{payment.provider}</Badge> : "-"}
                      </TableCell>
                      <TableCell className="font-semibold">Rp {payment.amount.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge variant="default">
                          <CheckCircle2 className="h-3 w-3 mr-1 text-emerald-500" />
                          Berhasil
                        </Badge>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
