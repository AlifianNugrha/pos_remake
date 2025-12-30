"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { XCircle, CheckCircle2, Clock, AlertTriangle } from "lucide-react"

const refunds = [
  {
    id: "REF-001",
    transactionId: "TRX-125",
    date: "2024-01-15 16:45",
    customer: "Ahmad Wijaya",
    amount: 85000,
    reason: "Makanan tidak sesuai pesanan",
    status: "completed",
    processedBy: "Manager A",
  },
  {
    id: "REF-002",
    transactionId: "TRX-118",
    date: "2024-01-15 14:20",
    customer: "Siti Nurhaliza",
    amount: 125000,
    reason: "Pembatalan pelanggan",
    status: "pending",
    processedBy: "-",
  },
  {
    id: "REF-003",
    transactionId: "TRX-095",
    date: "2024-01-14 19:30",
    customer: "Budi Santoso",
    amount: 45000,
    reason: "Kesalahan input kasir",
    status: "completed",
    processedBy: "Manager B",
  },
  {
    id: "REF-004",
    transactionId: "TRX-087",
    date: "2024-01-14 12:15",
    customer: "Walk-in Customer",
    amount: 65000,
    reason: "Komplain kualitas produk",
    status: "rejected",
    processedBy: "Manager A",
  },
]

const statusConfig = {
  completed: { label: "Disetujui", variant: "default" as const, icon: CheckCircle2, color: "text-emerald-500" },
  pending: { label: "Pending", variant: "secondary" as const, icon: Clock, color: "text-yellow-500" },
  rejected: { label: "Ditolak", variant: "destructive" as const, icon: XCircle, color: "text-red-500" },
}

export default function RefundsPage() {
  const totalRefunded = refunds.filter((r) => r.status === "completed").reduce((sum, r) => sum + r.amount, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Refund & Pembatalan</h1>
        <p className="text-muted-foreground">Kelola permintaan refund dan pembatalan transaksi</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Refund</CardTitle>
            <XCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{refunds.length}</div>
            <p className="text-xs text-muted-foreground">Bulan ini</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Nilai Refund</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Rp {totalRefunded.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Disetujui</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{refunds.filter((r) => r.status === "pending").length}</div>
            <p className="text-xs text-muted-foreground">Perlu review</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Approval Rate</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">75%</div>
            <p className="text-xs text-muted-foreground">3 dari 4 disetujui</p>
          </CardContent>
        </Card>
      </div>

      {/* Refunds Table */}
      <Card>
        <CardHeader>
          <CardTitle>Daftar Refund & Pembatalan</CardTitle>
          <CardDescription>Semua permintaan refund yang masuk</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID Refund</TableHead>
                  <TableHead>ID Transaksi</TableHead>
                  <TableHead>Tanggal</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Jumlah</TableHead>
                  <TableHead>Alasan</TableHead>
                  <TableHead>Diproses Oleh</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {refunds.map((refund) => {
                  const StatusIcon = statusConfig[refund.status].icon
                  return (
                    <TableRow key={refund.id}>
                      <TableCell className="font-medium">{refund.id}</TableCell>
                      <TableCell>{refund.transactionId}</TableCell>
                      <TableCell className="text-sm">{refund.date}</TableCell>
                      <TableCell>{refund.customer}</TableCell>
                      <TableCell className="font-semibold">Rp {refund.amount.toLocaleString()}</TableCell>
                      <TableCell className="text-sm max-w-[200px] truncate">{refund.reason}</TableCell>
                      <TableCell className="text-sm">{refund.processedBy}</TableCell>
                      <TableCell>
                        <Badge variant={statusConfig[refund.status].variant}>
                          <StatusIcon className={`h-3 w-3 mr-1 ${statusConfig[refund.status].color}`} />
                          {statusConfig[refund.status].label}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {refund.status === "pending" && (
                          <div className="flex gap-2">
                            <Button size="sm" variant="default">
                              Setujui
                            </Button>
                            <Button size="sm" variant="outline">
                              Tolak
                            </Button>
                          </div>
                        )}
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
