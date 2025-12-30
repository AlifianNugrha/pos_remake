"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, Search, Plus, Star, Gift, MessageSquare, Home, Crown, TrendingUp } from "lucide-react"
import Link from "next/link"

const customers = [
  {
    id: 1,
    name: "Budi Santoso",
    phone: "0812-3456-7890",
    email: "budi@email.com",
    points: 1250,
    tier: "Gold",
    visits: 45,
    lastVisit: "2 hari lalu",
    totalSpent: 5600000,
  },
  {
    id: 2,
    name: "Siti Nurhaliza",
    phone: "0813-4567-8901",
    email: "siti@email.com",
    points: 2100,
    tier: "Platinum",
    visits: 78,
    lastVisit: "Hari ini",
    totalSpent: 9800000,
  },
  {
    id: 3,
    name: "Ahmad Hidayat",
    phone: "0814-5678-9012",
    email: "ahmad@email.com",
    points: 450,
    tier: "Silver",
    visits: 12,
    lastVisit: "5 hari lalu",
    totalSpent: 1800000,
  },
  {
    id: 4,
    name: "Dewi Kusuma",
    phone: "0815-6789-0123",
    email: "dewi@email.com",
    points: 3400,
    tier: "Platinum",
    visits: 120,
    lastVisit: "Hari ini",
    totalSpent: 15200000,
  },
  {
    id: 5,
    name: "Roni Pratama",
    phone: "0816-7890-1234",
    email: "roni@email.com",
    points: 780,
    tier: "Gold",
    visits: 28,
    lastVisit: "1 hari lalu",
    totalSpent: 3400000,
  },
]

const vouchers = [
  {
    id: 1,
    code: "WELCOME20",
    description: "Diskon 20% untuk member baru",
    validUntil: "31 Des 2024",
    used: 45,
    limit: 100,
  },
  {
    id: 2,
    code: "LUNCH50K",
    description: "Diskon Rp 50K minimal belanja Rp 200K",
    validUntil: "15 Jan 2025",
    used: 123,
    limit: 200,
  },
  {
    id: 3,
    code: "FREEBEVERAGE",
    description: "Gratis 1 minuman pilihan",
    validUntil: "20 Jan 2025",
    used: 67,
    limit: 150,
  },
]

export default function CRMPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) || customer.phone.includes(searchQuery),
  )

  const getTierBadge = (tier: string) => {
    switch (tier) {
      case "Platinum":
        return <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 border-0">Platinum</Badge>
      case "Gold":
        return <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 border-0">Gold</Badge>
      default:
        return <Badge variant="secondary">Silver</Badge>
    }
  }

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
                <Users className="h-6 w-6 text-primary" />
                CRM & Loyalty Program
              </h1>
              <p className="text-sm text-muted-foreground">Kelola pelanggan & program loyalitas</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="gap-2 bg-transparent">
              <MessageSquare className="h-4 w-4" />
              Broadcast
            </Button>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Tambah Member
            </Button>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Total Members</CardDescription>
              <CardTitle className="text-3xl">1,247</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xs text-success flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                +89 bulan ini
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Platinum Members</CardDescription>
              <CardTitle className="text-3xl text-purple-500">89</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xs text-muted-foreground">Top tier customers</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Points Issued</CardDescription>
              <CardTitle className="text-3xl">245K</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xs text-muted-foreground">Bulan ini</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Voucher Redeemed</CardDescription>
              <CardTitle className="text-3xl">567</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xs text-muted-foreground">Bulan ini</div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="customers" className="space-y-4">
          <TabsList>
            <TabsTrigger value="customers">Customers</TabsTrigger>
            <TabsTrigger value="vouchers">Vouchers & Promos</TabsTrigger>
            <TabsTrigger value="loyalty">Loyalty Program</TabsTrigger>
          </TabsList>

          <TabsContent value="customers" className="space-y-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Cari customer..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Customers Table */}
            <Card>
              <CardHeader>
                <CardTitle>Daftar Member</CardTitle>
                <CardDescription>Semua pelanggan terdaftar</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-3 font-medium">Customer</th>
                        <th className="text-left p-3 font-medium">Tier</th>
                        <th className="text-right p-3 font-medium">Points</th>
                        <th className="text-right p-3 font-medium">Visits</th>
                        <th className="text-right p-3 font-medium">Total Spent</th>
                        <th className="text-left p-3 font-medium">Last Visit</th>
                        <th className="text-center p-3 font-medium">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredCustomers.map((customer) => (
                        <tr key={customer.id} className="border-b hover:bg-accent/50 transition-colors">
                          <td className="p-3">
                            <div>
                              <p className="font-medium">{customer.name}</p>
                              <p className="text-sm text-muted-foreground">{customer.phone}</p>
                            </div>
                          </td>
                          <td className="p-3">{getTierBadge(customer.tier)}</td>
                          <td className="p-3 text-right font-semibold">{customer.points.toLocaleString()}</td>
                          <td className="p-3 text-right">{customer.visits}x</td>
                          <td className="p-3 text-right font-medium">Rp {(customer.totalSpent / 1000).toFixed(0)}K</td>
                          <td className="p-3 text-sm text-muted-foreground">{customer.lastVisit}</td>
                          <td className="p-3 text-center">
                            <Button variant="ghost" size="sm">
                              Detail
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="vouchers" className="space-y-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {vouchers.map((voucher) => (
                <Card key={voucher.id} className="border-2 border-dashed">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <Gift className="h-8 w-8 text-primary" />
                      <Badge variant="outline">
                        {voucher.used}/{voucher.limit}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg font-mono">{voucher.code}</CardTitle>
                    <CardDescription>{voucher.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-muted-foreground">Valid: {voucher.validUntil}</p>
                      <Button size="sm" variant="outline">
                        Edit
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
              <Card className="border-2 border-dashed hover:border-primary transition-colors cursor-pointer">
                <CardContent className="flex flex-col items-center justify-center h-full min-h-[200px] gap-2">
                  <Plus className="h-12 w-12 text-muted-foreground" />
                  <p className="font-medium">Buat Voucher Baru</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="loyalty" className="space-y-4">
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="border-2">
                <CardHeader>
                  <Badge variant="secondary" className="w-fit mb-2">
                    Silver
                  </Badge>
                  <CardTitle>Member Silver</CardTitle>
                  <CardDescription>0 - 999 points</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Star className="h-4 w-4 text-muted-foreground" />
                    <span>5% cashback</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Gift className="h-4 w-4 text-muted-foreground" />
                    <span>Birthday voucher</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-yellow-500">
                <CardHeader>
                  <Badge className="w-fit mb-2 bg-gradient-to-r from-yellow-500 to-orange-500 border-0">Gold</Badge>
                  <CardTitle>Member Gold</CardTitle>
                  <CardDescription>1,000 - 2,999 points</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <span>10% cashback</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Gift className="h-4 w-4 text-yellow-500" />
                    <span>Priority support</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Crown className="h-4 w-4 text-yellow-500" />
                    <span>Exclusive deals</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-purple-500">
                <CardHeader>
                  <Badge className="w-fit mb-2 bg-gradient-to-r from-purple-500 to-pink-500 border-0">Platinum</Badge>
                  <CardTitle>Member Platinum</CardTitle>
                  <CardDescription>3,000+ points</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Star className="h-4 w-4 text-purple-500" />
                    <span>15% cashback</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Gift className="h-4 w-4 text-purple-500" />
                    <span>VIP treatment</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Crown className="h-4 w-4 text-purple-500" />
                    <span>Early access</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <TrendingUp className="h-4 w-4 text-purple-500" />
                    <span>Personal manager</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
