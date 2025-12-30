"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, Clock, CheckCircle2, XCircle, Package } from "lucide-react"

const purchaseOrders = [
  {
    id: "PO-001",
    date: "2024-01-15",
    supplier: "PT Beras Sejahtera",
    items: 5,
    total: 5000000,
    status: "pending",
    expectedDate: "2024-01-17",
  },
  {
    id: "PO-002",
    date: "2024-01-14",
    supplier: "CV Sayur Segar",
    items: 8,
    total: 2500000,
    status: "completed",
    expectedDate: "2024-01-16",
  },
  {
    id: "PO-003",
    date: "2024-01-13",
    supplier: "Toko Bumbu Nusantara",
    items: 12,
    total: 1800000,
    status: "completed",
    expectedDate: "2024-01-15",
  },
]

const statusConfig = {
  pending: { label: "Pending", variant: "secondary" as const, icon: Clock, color: "text-yellow-500" },
  completed: { label: "Selesai", variant: "default" as const, icon: CheckCircle2, color: "text-emerald-500" },
  cancelled: { label: "Batal", variant: "destructive" as const, icon: XCircle, color: "text-red-500" },
}

export default function PurchaseOrdersPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Purchase Order</h1>
          <p className="text-muted-foreground">Kelola pesanan pembelian ke supplier</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Buat PO Baru
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total PO</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{purchaseOrders.length}</div>
            <p className="text-xs text-muted-foreground">Bulan ini</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Nilai</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              Rp {purchaseOrders.reduce((sum, po) => sum + po.total, 0).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">Pembelian bulan ini</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{purchaseOrders.filter((po) => po.status === "pending").length}</div>
            <p className="text-xs text-muted-foreground">Menunggu pengiriman</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Selesai</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{purchaseOrders.filter((po) => po.status === "completed").length}</div>
            <p className="text-xs text-muted-foreground">PO diterima</p>
          </CardContent>
        </Card>
      </div>

      {/* PO Table */}
      <Card>
        <CardHeader>
          <CardTitle>Daftar Purchase Order</CardTitle>
          <CardDescription>Riwayat pemesanan ke supplier</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID PO</TableHead>
                  <TableHead>Tanggal Order</TableHead>
                  <TableHead>Supplier</TableHead>
                  <TableHead>Items</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Estimasi Terima</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {purchaseOrders.map((po) => {
                  const StatusIcon = statusConfig[po.status].icon
                  return (
                    <TableRow key={po.id}>
                      <TableCell className="font-medium">{po.id}</TableCell>
                      <TableCell>{po.date}</TableCell>
                      <TableCell>{po.supplier}</TableCell>
                      <TableCell>{po.items} items</TableCell>
                      <TableCell className="font-semibold">Rp {po.total.toLocaleString()}</TableCell>
                      <TableCell>{po.expectedDate}</TableCell>
                      <TableCell>
                        <Badge variant={statusConfig[po.status].variant}>
                          <StatusIcon className={`h-3 w-3 mr-1 ${statusConfig[po.status].color}`} />
                          {statusConfig[po.status].label}
                        </Badge>
                      </TableCell>
                      <TableCell>{po.status === "pending" && <Button size="sm">Terima Barang</Button>}</TableCell>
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
