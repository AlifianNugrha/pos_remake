"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, ShoppingCart, Trash2, Plus, Minus, CreditCard, Home, Grid3x3, User, Clock } from "lucide-react"
import Link from "next/link"

// Mock data
const categories = ["Semua", "Makanan", "Minuman", "Snack", "Dessert"]

const menuItems = [
  { id: 1, name: "Nasi Goreng Spesial", category: "Makanan", price: 35000, image: "/nasi-goreng.jpg" },
  { id: 2, name: "Ayam Bakar", category: "Makanan", price: 45000, image: "/ayam-bakar.jpg" },
  { id: 3, name: "Mie Goreng", category: "Makanan", price: 30000, image: "/mie-goreng.png" },
  { id: 4, name: "Es Teh Manis", category: "Minuman", price: 8000, image: "/es-teh.png" },
  { id: 5, name: "Jus Alpukat", category: "Minuman", price: 18000, image: "/jus-alpukat.jpg" },
  { id: 6, name: "Kopi Latte", category: "Minuman", price: 25000, image: "/kopi-latte.jpg" },
  { id: 7, name: "Kentang Goreng", category: "Snack", price: 15000, image: "/kentang-goreng.jpg" },
  { id: 8, name: "Nugget", category: "Snack", price: 20000, image: "/nugget.jpg" },
]

const tables = [
  { id: 1, number: "1", status: "available" },
  { id: 2, number: "2", status: "occupied" },
  { id: 3, number: "3", status: "available" },
  { id: 4, number: "4", status: "reserved" },
  { id: 5, number: "5", status: "available" },
  { id: 6, number: "6", status: "occupied" },
]

export default function POSPage() {
  const [selectedCategory, setSelectedCategory] = useState("Semua")
  const [cart, setCart] = useState<Array<{ id: number; name: string; price: number; quantity: number }>>([])
  const [selectedTable, setSelectedTable] = useState<string | null>(null)
  const [orderType, setOrderType] = useState<"dine-in" | "takeaway">("dine-in")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredItems = menuItems.filter(
    (item) =>
      (selectedCategory === "Semua" || item.category === selectedCategory) &&
      item.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const addToCart = (item: (typeof menuItems)[0]) => {
    const existing = cart.find((c) => c.id === item.id)
    if (existing) {
      setCart(cart.map((c) => (c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c)))
    } else {
      setCart([...cart, { ...item, quantity: 1 }])
    }
  }

  const removeFromCart = (id: number) => {
    setCart(cart.filter((c) => c.id !== id))
  }

  const updateQuantity = (id: number, delta: number) => {
    setCart(
      cart
        .map((c) => (c.id === id ? { ...c, quantity: Math.max(0, c.quantity + delta) } : c))
        .filter((c) => c.quantity > 0),
    )
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = total * 0.1
  const grandTotal = total + tax

  return (
    <div className="h-screen flex flex-col bg-background">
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
              <h1 className="text-2xl font-bold">POS Kasir</h1>
              <p className="text-sm text-muted-foreground">Kasir: Admin | Shift: Pagi</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="gap-2">
              <Clock className="h-3 w-3" />
              {new Date().toLocaleTimeString("id-ID")}
            </Badge>
            <Button variant="outline" size="icon">
              <User className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Menu Section */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Order Type & Table Selection */}
          <div className="p-4 border-b bg-card">
            <Tabs value={orderType} onValueChange={(v) => setOrderType(v as typeof orderType)}>
              <TabsList className="grid w-full max-w-md grid-cols-2">
                <TabsTrigger value="dine-in">Dine In</TabsTrigger>
                <TabsTrigger value="takeaway">Takeaway</TabsTrigger>
              </TabsList>
            </Tabs>

            {orderType === "dine-in" && (
              <div className="mt-4">
                <p className="text-sm font-medium mb-2">Pilih Meja:</p>
                <div className="flex gap-2 flex-wrap">
                  {tables.map((table) => (
                    <Button
                      key={table.id}
                      variant={selectedTable === table.number ? "default" : "outline"}
                      size="sm"
                      disabled={table.status === "occupied"}
                      onClick={() => setSelectedTable(table.number)}
                      className="relative"
                    >
                      <Grid3x3 className="h-4 w-4 mr-1" />
                      Meja {table.number}
                      {table.status === "reserved" && (
                        <Badge className="ml-2 h-5 px-1.5" variant="secondary">
                          R
                        </Badge>
                      )}
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Search */}
          <div className="p-4 border-b bg-card">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Cari menu..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Categories */}
          <div className="p-4 border-b bg-card">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {categories.map((cat) => (
                <Button
                  key={cat}
                  variant={selectedCategory === cat ? "default" : "outline"}
                  onClick={() => setSelectedCategory(cat)}
                  className="whitespace-nowrap"
                >
                  {cat}
                </Button>
              ))}
            </div>
          </div>

          {/* Menu Items */}
          <div className="flex-1 overflow-auto p-4">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredItems.map((item) => (
                <Card
                  key={item.id}
                  className="overflow-hidden cursor-pointer hover:shadow-lg transition-all"
                  onClick={() => addToCart(item)}
                >
                  <div className="aspect-square relative">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-3">
                    <h3 className="font-semibold text-sm mb-1 line-clamp-2">{item.name}</h3>
                    <p className="text-primary font-bold">Rp {item.price.toLocaleString("id-ID")}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Cart Section */}
        <div className="w-96 border-l bg-card flex flex-col">
          <div className="p-4 border-b">
            <div className="flex items-center gap-2 text-lg font-semibold">
              <ShoppingCart className="h-5 w-5" />
              Order Cart
              {cart.length > 0 && <Badge variant="secondary">{cart.length} items</Badge>}
            </div>
            {selectedTable && <p className="text-sm text-muted-foreground mt-1">Meja: {selectedTable}</p>}
          </div>

          <div className="flex-1 overflow-auto p-4 space-y-3">
            {cart.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <ShoppingCart className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>Belum ada item</p>
              </div>
            ) : (
              cart.map((item) => (
                <Card key={item.id} className="p-3">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-sm flex-1">{item.name}</h4>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 text-destructive"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7 bg-transparent"
                        onClick={() => updateQuantity(item.id, -1)}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7 bg-transparent"
                        onClick={() => updateQuantity(item.id, 1)}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                    <p className="font-semibold">Rp {(item.price * item.quantity).toLocaleString("id-ID")}</p>
                  </div>
                </Card>
              ))
            )}
          </div>

          <div className="border-t p-4 space-y-3">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>Rp {total.toLocaleString("id-ID")}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Pajak (10%)</span>
                <span>Rp {tax.toLocaleString("id-ID")}</span>
              </div>
              <div className="flex justify-between text-lg font-bold pt-2 border-t">
                <span>Total</span>
                <span className="text-primary">Rp {grandTotal.toLocaleString("id-ID")}</span>
              </div>
            </div>

            <Button
              className="w-full gap-2"
              size="lg"
              disabled={cart.length === 0 || (orderType === "dine-in" && !selectedTable)}
            >
              <CreditCard className="h-4 w-4" />
              Bayar Sekarang
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
