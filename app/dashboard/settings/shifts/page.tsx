"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, Clock, DollarSign, CheckCircle2 } from "lucide-react"

const shifts = [
  {
    id: "SHIFT-001",
    cashier: "Kasir Siti",
    startTime: "08:00",
    endTime: "16:00",
    startingCash: 1000000,
    endingCash: 3500000,
    totalSales: 2500000,
    status: "completed",
    date: "2024-01-15",
  },
  {
    id: "SHIFT-002",
    cashier: "Kasir Budi",
    startTime: "16:00",
    endTime: "22:00",
    startingCash: 1000000,
    endingCash: null,
    totalSales: 1800000,
    status: "active",
    date: "2024-01-15",
  },
]

export default function ShiftsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Shift & Kasir</h1>
          <p className="text-muted-foreground">Kelola shift kerja dan cash drawer</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Buka Shift Baru
        </Button>
      </div>

      {/* Active Shift */}
      <Card className="border-primary">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Shift Aktif</CardTitle>
              <CardDescription>Kasir Budi - SHIFT-002</CardDescription>
            </div>
            <Badge variant="default" className="gap-1">
              <Clock className="h-3 w-3" />
              Active
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Waktu Mulai</p>
              <p className="text-2xl font-bold">16:00</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Modal Awal</p>
              <p className="text-2xl font-bold">Rp 1.000.000</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Total Penjualan</p>
              <p className="text-2xl font-bold text-emerald-500">Rp 1.800.000</p>
            </div>
            <div className="flex items-center">
              <Button className="w-full">Tutup Shift</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Shift History */}
      <Card>
        <CardHeader>
          <CardTitle>Riwayat Shift</CardTitle>
          <CardDescription>History shift dan cash drawer</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID Shift</TableHead>
                  <TableHead>Tanggal</TableHead>
                  <TableHead>Kasir</TableHead>
                  <TableHead>Waktu</TableHead>
                  <TableHead>Modal Awal</TableHead>
                  <TableHead>Modal Akhir</TableHead>
                  <TableHead>Total Sales</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {shifts.map((shift) => (
                  <TableRow key={shift.id}>
                    <TableCell className="font-medium">{shift.id}</TableCell>
                    <TableCell>{shift.date}</TableCell>
                    <TableCell>{shift.cashier}</TableCell>
                    <TableCell className="text-sm">
                      {shift.startTime} - {shift.endTime}
                    </TableCell>
                    <TableCell>Rp {shift.startingCash.toLocaleString()}</TableCell>
                    <TableCell>{shift.endingCash ? `Rp ${shift.endingCash.toLocaleString()}` : "-"}</TableCell>
                    <TableCell className="font-semibold">Rp {shift.totalSales.toLocaleString()}</TableCell>
                    <TableCell>
                      <Badge variant={shift.status === "completed" ? "default" : "secondary"}>
                        {shift.status === "completed" ? (
                          <>
                            <CheckCircle2 className="h-3 w-3 mr-1" />
                            Selesai
                          </>
                        ) : (
                          <>
                            <Clock className="h-3 w-3 mr-1" />
                            Aktif
                          </>
                        )}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Today Summary */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Shift Hari Ini</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{shifts.length}</div>
            <p className="text-xs text-muted-foreground">1 aktif, 1 selesai</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Sales Hari Ini</CardTitle>
            <DollarSign className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              Rp {shifts.reduce((sum, s) => sum + s.totalSales, 0).toLocaleString()}
            </div>
            <p className="text-xs text-emerald-600 font-medium">Dari semua shift</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cash Balance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Rp 2.800.000</div>
            <p className="text-xs text-muted-foreground">Di cash drawer</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
