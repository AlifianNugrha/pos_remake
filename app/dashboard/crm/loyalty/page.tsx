"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Crown, Star, Award, Users } from "lucide-react"

const loyaltyTiers = [
  {
    name: "Silver",
    icon: Star,
    color: "text-gray-400",
    bgColor: "bg-gray-100",
    members: 234,
    benefits: ["5% discount", "Birthday voucher", "Priority support"],
    minSpend: 1000000,
  },
  {
    name: "Gold",
    icon: Award,
    color: "text-yellow-500",
    bgColor: "bg-yellow-100",
    members: 89,
    benefits: ["10% discount", "Free delivery", "Exclusive menu access", "Monthly voucher"],
    minSpend: 5000000,
  },
  {
    name: "Platinum",
    icon: Crown,
    color: "text-purple-500",
    bgColor: "bg-purple-100",
    members: 12,
    benefits: ["15% discount", "Free delivery", "VIP events", "Personal account manager", "Custom menu"],
    minSpend: 10000000,
  },
]

export default function LoyaltyPage() {
  const totalMembers = loyaltyTiers.reduce((sum, tier) => sum + tier.members, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Program Loyalty</h1>
        <p className="text-muted-foreground">Kelola tier dan benefit program loyalitas</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Member</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalMembers}</div>
            <p className="text-xs text-emerald-600 font-medium">+15 member baru bulan ini</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">78%</div>
            <p className="text-xs text-muted-foreground">Member aktif</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Lifetime Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Rp 8.5jt</div>
            <p className="text-xs text-muted-foreground">Per member</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Points Redeemed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">45.2K</div>
            <p className="text-xs text-muted-foreground">Bulan ini</p>
          </CardContent>
        </Card>
      </div>

      {/* Loyalty Tiers */}
      <div className="grid gap-4 md:grid-cols-3">
        {loyaltyTiers.map((tier) => {
          const Icon = tier.icon
          const percentage = Math.round((tier.members / totalMembers) * 100)

          return (
            <Card key={tier.name}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className={`h-12 w-12 rounded-full ${tier.bgColor} flex items-center justify-center`}>
                    <Icon className={`h-6 w-6 ${tier.color}`} />
                  </div>
                  <Badge variant="outline">{tier.members} members</Badge>
                </div>
                <CardTitle className="mt-4">{tier.name}</CardTitle>
                <CardDescription>Min. spend: Rp {(tier.minSpend / 1000000).toFixed(1)}jt</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Member distribution</span>
                    <span className="font-medium">{percentage}%</span>
                  </div>
                  <Progress value={percentage} />
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-sm">Benefits:</h4>
                  <ul className="space-y-1">
                    {tier.benefits.map((benefit, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-primary mt-0.5">•</span>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Member Progress Example */}
      <Card>
        <CardHeader>
          <CardTitle>Contoh Progress Member</CardTitle>
          <CardDescription>Tracking progress member menuju tier berikutnya</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold">Ahmad Wijaya</h4>
                  <p className="text-sm text-muted-foreground">Silver Member</p>
                </div>
                <Badge variant="outline">3.2jt spent</Badge>
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Progress to Gold</span>
                  <span className="font-medium">64%</span>
                </div>
                <Progress value={64} />
                <p className="text-xs text-muted-foreground">Rp 1.8jt lagi untuk upgrade ke Gold</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
