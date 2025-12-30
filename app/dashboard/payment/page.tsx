"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CreditCard, Smartphone, Wallet, Banknote, Home, CheckCircle, Clock, QrCode } from "lucide-react"
import Link from "next/link"

const transactions = [
  { id: "TRX001", amount: 125000, method: "QRIS", status: "success", time: "10:23", customer: "Budi S." },
  { id: "TRX002", amount: 85000, method: "Cash", status: "success", time: "10:45", customer: "Siti N." },
  { id: "TRX003", amount: 250000, method: "GoPay", status: "pending", time: "11:12", customer: "Ahmad H." },
  { id: "TRX004", amount: 180000, method: "Transfer", status: "success", time: "11:35", customer: "Dewi K." },
]

export default function PaymentPage() {
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null)

  const paymentMethods = [
    { id: "qris", name: "QRIS", icon: QrCode, description: "Scan QR untuk bayar", color: "text-primary" },
    { id: "ewallet", name: "E-Wallet", icon: Smartphone, description: "GoPay, OVO, Dana", color: "text-chart-2" },
    { id: "transfer", name: "Transfer Bank", icon: Wallet, description: "BCA, Mandiri, BRI", color: "text-chart-3" },
    { id: "cash", name: "Tunai", icon: Banknote, description: "Pembayaran cash", color: "text-chart-4" },
  ]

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
                <CreditCard className="h-6 w-6 text-primary" />
                Payment Gateway
              </h1>
              <p className="text-sm text-muted-foreground">Multi-method payment system</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Total Hari Ini</CardDescription>
              <CardTitle className="text-3xl">Rp 4.8M</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">127 transaksi</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>QRIS</CardDescription>
              <CardTitle className="text-3xl">Rp 2.16M</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">45% dari total</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>E-Wallet</CardDescription>
              <CardTitle className="text-3xl">Rp 1.2M</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">25% dari total</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Success Rate</CardDescription>
              <CardTitle className="text-3xl text-success">98.5%</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">Sangat baik</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Payment Methods */}
          <Card>
            <CardHeader>
              <CardTitle>Metode Pembayaran</CardTitle>
              <CardDescription>Pilih metode pembayaran yang tersedia</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {paymentMethods.map((method) => {
                const Icon = method.icon
                return (
                  <div
                    key={method.id}
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all hover:shadow-md ${
                      selectedMethod === method.id ? "border-primary bg-accent" : "border-border"
                    }`}
                    onClick={() => setSelectedMethod(method.id)}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-3 bg-accent rounded-lg ${method.color}`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold">{method.name}</h4>
                        <p className="text-sm text-muted-foreground">{method.description}</p>
                      </div>
                      {selectedMethod === method.id && <CheckCircle className="h-5 w-5 text-primary" />}
                    </div>
                  </div>
                )
              })}
            </CardContent>
          </Card>

          {/* Recent Transactions */}
          <Card>
            <CardHeader>
              <CardTitle>Transaksi Terbaru</CardTitle>
              <CardDescription>Real-time transaction monitoring</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {transactions.map((trx) => (
                <div key={trx.id} className="flex items-center justify-between p-3 bg-accent rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-background rounded">
                      <CreditCard className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{trx.id}</p>
                      <p className="text-xs text-muted-foreground">
                        {trx.customer} • {trx.time}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">Rp {trx.amount.toLocaleString("id-ID")}</p>
                    <div className="flex items-center gap-1 justify-end">
                      {trx.status === "success" ? (
                        <>
                          <CheckCircle className="h-3 w-3 text-success" />
                          <span className="text-xs text-success">Success</span>
                        </>
                      ) : (
                        <>
                          <Clock className="h-3 w-3 text-warning" />
                          <span className="text-xs text-warning">Pending</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Payment Methods Detail */}
        <Card>
          <CardHeader>
            <CardTitle>Konfigurasi Payment Gateway</CardTitle>
            <CardDescription>Setup dan kelola integrasi pembayaran</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="qris">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="qris">QRIS</TabsTrigger>
                <TabsTrigger value="ewallet">E-Wallet</TabsTrigger>
                <TabsTrigger value="bank">Bank Transfer</TabsTrigger>
                <TabsTrigger value="cash">Cash</TabsTrigger>
              </TabsList>
              <TabsContent value="qris" className="space-y-4 pt-4">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <h4 className="font-semibold">Status Integrasi</h4>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-success text-white">
                        Active
                      </Badge>
                      <span className="text-sm text-muted-foreground">Connected to Xendit</span>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Transaksi hari ini:</span>
                        <span className="font-medium">57 transaksi</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Total volume:</span>
                        <span className="font-medium">Rp 2.16M</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Avg. transaction:</span>
                        <span className="font-medium">Rp 37.9K</span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-accent p-6 rounded-lg flex items-center justify-center">
                    <div className="text-center space-y-3">
                      <div className="bg-white p-4 rounded-lg inline-block">
                        <QrCode className="h-32 w-32 text-foreground" />
                      </div>
                      <p className="text-sm text-muted-foreground">Sample QRIS Code</p>
                    </div>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="ewallet" className="space-y-4 pt-4">
                <div className="grid md:grid-cols-3 gap-4">
                  {["GoPay", "OVO", "Dana", "ShopeePay", "LinkAja"].map((wallet) => (
                    <Card key={wallet}>
                      <CardContent className="pt-6 text-center">
                        <Smartphone className="h-8 w-8 mx-auto mb-3 text-primary" />
                        <h4 className="font-semibold mb-2">{wallet}</h4>
                        <Badge variant="secondary" className="bg-success text-white">
                          Connected
                        </Badge>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
              <TabsContent value="bank" className="space-y-4 pt-4">
                <div className="grid md:grid-cols-3 gap-4">
                  {["BCA", "Mandiri", "BRI", "BNI", "Permata"].map((bank) => (
                    <Card key={bank}>
                      <CardContent className="pt-6 text-center">
                        <Wallet className="h-8 w-8 mx-auto mb-3 text-primary" />
                        <h4 className="font-semibold mb-2">Bank {bank}</h4>
                        <Badge variant="secondary" className="bg-success text-white">
                          Active
                        </Badge>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
              <TabsContent value="cash" className="space-y-4 pt-4">
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <h4 className="font-semibold">Transaksi Cash Hari Ini</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Total transaksi:</span>
                          <span className="font-medium">38 transaksi</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Total cash:</span>
                          <span className="font-medium">Rp 1.44M</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Cash in drawer:</span>
                          <span className="font-medium">Rp 850K</span>
                        </div>
                      </div>
                      <Button className="w-full">Setor ke Bank</Button>
                    </div>
                    <div className="bg-accent p-6 rounded-lg">
                      <h4 className="font-semibold mb-4">Pecahan Uang</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Rp 100.000:</span>
                          <span className="font-medium">8 lembar</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Rp 50.000:</span>
                          <span className="font-medium">3 lembar</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Rp 20.000:</span>
                          <span className="font-medium">12 lembar</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Koin:</span>
                          <span className="font-medium">Rp 25.000</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
