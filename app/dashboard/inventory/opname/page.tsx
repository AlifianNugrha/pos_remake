"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Save, ClipboardCheck } from "lucide-react"

const stockOpnameItems = [
  { id: "1", name: "Beras Premium", unit: "Kg", systemStock: 50, actualStock: 48, difference: -2 },
  { id: "2", name: "Ayam Segar", unit: "Kg", systemStock: 20, actualStock: 20, difference: 0 },
  { id: "3", name: "Minyak Goreng", unit: "Liter", systemStock: 15, actualStock: 16, difference: 1 },
  { id: "4", name: "Telur", unit: "Kg", systemStock: 30, actualStock: 28, difference: -2 },
]

export default function StockOpnamePage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Stok Opname</h1>
          <p className="text-muted-foreground">Verifikasi dan sesuaikan stok fisik dengan sistem</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <ClipboardCheck className="h-4 w-4 mr-2" />
            Mulai Opname Baru
          </Button>
          <Button>
            <Save className="h-4 w-4 mr-2" />
            Simpan Hasil
          </Button>
        </div>
      </div>

      {/* Summary */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Item</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stockOpnameItems.length}</div>
            <p className="text-xs text-muted-foreground">Sedang diperiksa</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Selisih Minus</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-500">
              {stockOpnameItems.filter((item) => item.difference < 0).length}
            </div>
            <p className="text-xs text-muted-foreground">Item kurang</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Selisih Plus</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-500">
              {stockOpnameItems.filter((item) => item.difference > 0).length}
            </div>
            <p className="text-xs text-muted-foreground">Item lebih</p>
          </CardContent>
        </Card>
      </div>

      {/* Opname Table */}
      <Card>
        <CardHeader>
          <CardTitle>Form Stok Opname</CardTitle>
          <CardDescription>Masukkan jumlah stok aktual untuk setiap item</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nama Barang</TableHead>
                  <TableHead>Unit</TableHead>
                  <TableHead>Stok Sistem</TableHead>
                  <TableHead>Stok Aktual</TableHead>
                  <TableHead>Selisih</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {stockOpnameItems.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell>{item.unit}</TableCell>
                    <TableCell>{item.systemStock}</TableCell>
                    <TableCell>
                      <Input type="number" defaultValue={item.actualStock} className="w-24" />
                    </TableCell>
                    <TableCell>
                      <span
                        className={
                          item.difference < 0
                            ? "text-red-500 font-semibold"
                            : item.difference > 0
                              ? "text-emerald-500 font-semibold"
                              : ""
                        }
                      >
                        {item.difference > 0 ? "+" : ""}
                        {item.difference}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={item.difference === 0 ? "default" : item.difference < 0 ? "destructive" : "secondary"}
                      >
                        {item.difference === 0 ? "Sesuai" : item.difference < 0 ? "Kurang" : "Lebih"}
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
