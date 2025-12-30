"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, Gift, Calendar, TrendingUp } from "lucide-react"

const promotions = [
  {
    id: "PROMO001",
    name: "Weekend Special 20%",
    type: "Discount",
    value: "20%",
    startDate: "2024-01-20",
    endDate: "2024-01-31",
    used: 145,
    target: 500,
    status: "active",
  },
  {
    id: "PROMO002",
    name: "Buy 2 Get 1 Free",
    type: "Bundle",
    value: "1 Free Item",
    startDate: "2024-01-15",
    endDate: "2024-01-28",
    used: 89,
    target: 200,
    status: "active",
  },
  {
    id: "PROMO003",
    name: "Free Delivery",
    type: "Shipping",
    value: "Rp 0",
    startDate: "2024-01-10",
    endDate: "2024-01-25",
    used: 234,
    target: 300,
    status: "active",
  },
]

export default function PromotionsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Promosi & Voucher</h1>
          <p className="text-muted-foreground">Buat dan kelola kampanye promosi</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Buat Promosi Baru
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Promos</CardTitle>
            <Gift className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{promotions.length}</div>
            <p className="text-xs text-muted-foreground">Sedang berjalan</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Redemptions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{promotions.reduce((sum, p) => sum + p.used, 0)}</div>
            <p className="text-xs text-emerald-600 font-medium">+23% vs bulan lalu</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">42%</div>
            <p className="text-xs text-muted-foreground">Promo to purchase</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Savings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Rp 12.5jt</div>
            <p className="text-xs text-muted-foreground">Customer savings</p>
          </CardContent>
        </Card>
      </div>

      {/* Promotions Table */}
      <Card>
        <CardHeader>
          <CardTitle>Daftar Promosi Aktif</CardTitle>
          <CardDescription>Kelola semua kampanye promosi yang sedang berjalan</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Kode Promo</TableHead>
                  <TableHead>Nama Promosi</TableHead>
                  <TableHead>Tipe</TableHead>
                  <TableHead>Value</TableHead>
                  <TableHead>Periode</TableHead>
                  <TableHead>Usage</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {promotions.map((promo) => {
                  const usagePercentage = Math.round((promo.used / promo.target) * 100)

                  return (
                    <TableRow key={promo.id}>
                      <TableCell className="font-medium">{promo.id}</TableCell>
                      <TableCell>{promo.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{promo.type}</Badge>
                      </TableCell>
                      <TableCell className="font-semibold">{promo.value}</TableCell>
                      <TableCell className="text-sm">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3 text-muted-foreground" />
                          {promo.startDate} - {promo.endDate}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="text-sm font-medium">
                            {promo.used} / {promo.target}
                          </div>
                          <div className="w-full bg-secondary rounded-full h-1.5">
                            <div className="bg-primary h-1.5 rounded-full" style={{ width: `${usagePercentage}%` }} />
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="default">Aktif</Badge>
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
