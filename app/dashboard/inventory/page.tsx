"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Package, Search, Plus, AlertTriangle, TrendingUp, Home, Download, Upload } from "lucide-react"
import Link from "next/link"

const inventoryItems = [
  {
    id: 1,
    name: "Beras Premium",
    category: "Bahan Pokok",
    stock: 50,
    unit: "kg",
    minStock: 20,
    price: 15000,
    status: "sufficient",
  },
  { id: 2, name: "Ayam Fillet", category: "Protein", stock: 8, unit: "kg", minStock: 10, price: 45000, status: "low" },
  {
    id: 3,
    name: "Minyak Goreng",
    category: "Bahan Pokok",
    stock: 15,
    unit: "liter",
    minStock: 10,
    price: 18000,
    status: "sufficient",
  },
  {
    id: 4,
    name: "Cabai Merah",
    category: "Sayuran",
    stock: 2,
    unit: "kg",
    minStock: 5,
    price: 35000,
    status: "critical",
  },
  {
    id: 5,
    name: "Teh Celup",
    category: "Minuman",
    stock: 100,
    unit: "pcs",
    minStock: 50,
    price: 500,
    status: "sufficient",
  },
  {
    id: 6,
    name: "Kopi Bubuk",
    category: "Minuman",
    stock: 20,
    unit: "kg",
    minStock: 10,
    price: 80000,
    status: "sufficient",
  },
  { id: 7, name: "Kentang", category: "Sayuran", stock: 12, unit: "kg", minStock: 15, price: 12000, status: "low" },
  { id: 8, name: "Nugget Frozen", category: "Frozen", stock: 5, unit: "kg", minStock: 8, price: 55000, status: "low" },
]

export default function InventoryPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const categories = ["all", "Bahan Pokok", "Protein", "Sayuran", "Minuman", "Frozen"]

  const getStatusBadge = (status: string, stock: number, minStock: number) => {
    if (status === "critical") {
      return <Badge variant="destructive">Kritis</Badge>
    }
    if (status === "low") {
      return <Badge className="bg-warning text-white">Rendah</Badge>
    }
    return <Badge variant="secondary">Cukup</Badge>
  }

  const filteredItems = inventoryItems.filter(
    (item) =>
      (selectedCategory === "all" || item.category === selectedCategory) &&
      item.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const criticalCount = inventoryItems.filter((i) => i.status === "critical").length
  const lowCount = inventoryItems.filter((i) => i.status === "low").length
  const totalValue = inventoryItems.reduce((sum, item) => sum + item.stock * item.price, 0)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon">
                <Home className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold flex items-center gap-2">
                <Package className="h-6 w-6 text-primary" />
                Inventory Management
              </h1>
              <p className="text-sm text-muted-foreground">Kelola stok & supplier</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="gap-2 bg-transparent">
              <Download className="h-4 w-4" />
              Export
            </Button>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Tambah Item
            </Button>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Total Items</CardDescription>
              <CardTitle className="text-3xl">{inventoryItems.length}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xs text-muted-foreground">Berbagai kategori</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Stok Kritis</CardDescription>
              <CardTitle className="text-3xl text-destructive">{criticalCount}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xs text-destructive flex items-center gap-1">
                <AlertTriangle className="h-3 w-3" />
                Perlu segera restock
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Stok Rendah</CardDescription>
              <CardTitle className="text-3xl text-warning">{lowCount}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xs text-muted-foreground">Mendekati minimum</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Total Nilai</CardDescription>
              <CardTitle className="text-3xl">Rp {(totalValue / 1000000).toFixed(1)}M</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xs text-success flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                Nilai inventaris
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Cari item..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2 overflow-x-auto">
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={selectedCategory === cat ? "default" : "outline"}
                onClick={() => setSelectedCategory(cat)}
                className="whitespace-nowrap"
              >
                {cat === "all" ? "Semua" : cat}
              </Button>
            ))}
          </div>
        </div>

        {/* Inventory Table */}
        <Card>
          <CardHeader>
            <CardTitle>Daftar Stok</CardTitle>
            <CardDescription>Monitor dan kelola stok bahan baku</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-3 font-medium">Item</th>
                    <th className="text-left p-3 font-medium">Kategori</th>
                    <th className="text-right p-3 font-medium">Stok</th>
                    <th className="text-right p-3 font-medium">Min. Stok</th>
                    <th className="text-right p-3 font-medium">Harga/Unit</th>
                    <th className="text-right p-3 font-medium">Total Nilai</th>
                    <th className="text-center p-3 font-medium">Status</th>
                    <th className="text-center p-3 font-medium">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredItems.map((item) => (
                    <tr key={item.id} className="border-b hover:bg-accent/50 transition-colors">
                      <td className="p-3">
                        <div className="font-medium">{item.name}</div>
                      </td>
                      <td className="p-3">
                        <Badge variant="outline">{item.category}</Badge>
                      </td>
                      <td className="p-3 text-right font-medium">
                        {item.stock} {item.unit}
                      </td>
                      <td className="p-3 text-right text-muted-foreground">
                        {item.minStock} {item.unit}
                      </td>
                      <td className="p-3 text-right">Rp {item.price.toLocaleString("id-ID")}</td>
                      <td className="p-3 text-right font-semibold">
                        Rp {(item.stock * item.price).toLocaleString("id-ID")}
                      </td>
                      <td className="p-3 text-center">{getStatusBadge(item.status, item.stock, item.minStock)}</td>
                      <td className="p-3 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <Button variant="ghost" size="sm" className="gap-1">
                            <Upload className="h-3 w-3" />
                            Tambah
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
