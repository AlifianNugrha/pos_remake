"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChefHat, Clock, CheckCircle, AlertCircle, Home, Bell } from "lucide-react"
import Link from "next/link"

// Mock data
const orders = [
  {
    id: "ORD001",
    table: "5",
    items: [
      { name: "Nasi Goreng Spesial", qty: 2, notes: "Pedas level 3" },
      { name: "Es Teh Manis", qty: 2, notes: "" },
    ],
    time: "5 menit",
    priority: "high",
    status: "pending",
  },
  {
    id: "ORD002",
    table: "Takeaway",
    items: [
      { name: "Ayam Bakar", qty: 1, notes: "Tanpa sambal" },
      { name: "Jus Alpukat", qty: 1, notes: "Gula dikit" },
    ],
    time: "3 menit",
    priority: "urgent",
    status: "pending",
  },
  {
    id: "ORD003",
    table: "2",
    items: [
      { name: "Mie Goreng", qty: 1, notes: "" },
      { name: "Kopi Latte", qty: 1, notes: "Hot" },
    ],
    time: "8 menit",
    priority: "normal",
    status: "cooking",
  },
  {
    id: "ORD004",
    table: "7",
    items: [
      { name: "Kentang Goreng", qty: 3, notes: "" },
      { name: "Nugget", qty: 2, notes: "" },
    ],
    time: "12 menit",
    priority: "normal",
    status: "cooking",
  },
]

export default function KitchenPage() {
  const [orderList, setOrderList] = useState(orders)
  const [activeTab, setActiveTab] = useState("all")

  const updateStatus = (id: string, newStatus: string) => {
    setOrderList(orderList.map((order) => (order.id === id ? { ...order, status: newStatus } : order)))
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "bg-destructive text-destructive-foreground"
      case "high":
        return "bg-warning text-white"
      default:
        return "bg-secondary text-secondary-foreground"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "border-warning"
      case "cooking":
        return "border-info"
      case "ready":
        return "border-success"
      default:
        return ""
    }
  }

  const filteredOrders = orderList.filter((order) => {
    if (activeTab === "all") return true
    return order.status === activeTab
  })

  const pendingCount = orderList.filter((o) => o.status === "pending").length
  const cookingCount = orderList.filter((o) => o.status === "cooking").length

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card sticky top-0 z-10">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon">
                <Home className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold flex items-center gap-2">
                <ChefHat className="h-6 w-6 text-primary" />
                Kitchen Display System
              </h1>
              <p className="text-sm text-muted-foreground">Monitor & kelola semua pesanan</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="gap-2 bg-transparent">
              <Bell className="h-4 w-4" />
              {pendingCount + cookingCount} Active
            </Button>
            <Badge variant="outline" className="gap-2">
              <Clock className="h-3 w-3" />
              {new Date().toLocaleTimeString("id-ID")}
            </Badge>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="p-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
          <TabsList className="grid w-full max-w-2xl grid-cols-4">
            <TabsTrigger value="all" className="gap-2">
              Semua <Badge variant="secondary">{orderList.length}</Badge>
            </TabsTrigger>
            <TabsTrigger value="pending" className="gap-2">
              Pending <Badge variant="secondary">{pendingCount}</Badge>
            </TabsTrigger>
            <TabsTrigger value="cooking" className="gap-2">
              Cooking <Badge variant="secondary">{cookingCount}</Badge>
            </TabsTrigger>
            <TabsTrigger value="ready">Ready</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Orders Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredOrders.map((order) => (
            <Card key={order.id} className={`border-2 ${getStatusColor(order.status)}`}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{order.id}</CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                      {order.table.startsWith("Meja") ? order.table : `Meja ${order.table}`}
                    </p>
                  </div>
                  <Badge className={getPriorityColor(order.priority)} variant="secondary">
                    {order.priority.toUpperCase()}
                  </Badge>
                </div>
                <div className="flex items-center gap-2 text-sm font-medium text-destructive mt-2">
                  <Clock className="h-4 w-4" />
                  {order.time}
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {/* Items */}
                <div className="space-y-2">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="bg-accent/50 rounded-md p-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{item.name}</span>
                        <Badge variant="outline">x{item.qty}</Badge>
                      </div>
                      {item.notes && (
                        <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                          <AlertCircle className="h-3 w-3" />
                          {item.notes}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-2">
                  {order.status === "pending" && (
                    <Button className="flex-1" variant="default" onClick={() => updateStatus(order.id, "cooking")}>
                      Mulai Masak
                    </Button>
                  )}
                  {order.status === "cooking" && (
                    <Button className="flex-1 gap-2" variant="default" onClick={() => updateStatus(order.id, "ready")}>
                      <CheckCircle className="h-4 w-4" />
                      Siap
                    </Button>
                  )}
                  {order.status === "ready" && (
                    <Button className="flex-1 bg-transparent" variant="outline" disabled>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Selesai
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredOrders.length === 0 && (
          <div className="text-center py-12">
            <ChefHat className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
            <p className="text-muted-foreground">Tidak ada pesanan {activeTab !== "all" && activeTab}</p>
          </div>
        )}
      </div>
    </div>
  )
}
