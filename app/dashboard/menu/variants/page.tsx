"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit } from "lucide-react"

const menuWithVariants = [
  {
    id: "1",
    name: "Nasi Goreng",
    variants: [
      { name: "Biasa", price: 25000 },
      { name: "Special", price: 35000 },
      { name: "Seafood", price: 45000 },
    ],
    modifiers: ["Extra Telur (+5k)", "Extra Ayam (+10k)", "Pedas Level 1-5"],
  },
  {
    id: "2",
    name: "Es Teh",
    variants: [
      { name: "Manis", price: 8000 },
      { name: "Tawar", price: 8000 },
    ],
    modifiers: ["Less Sugar", "No Ice", "Extra Ice"],
  },
]

export default function VariantsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Variant & Modifikasi</h1>
          <p className="text-muted-foreground">Atur pilihan variant dan modifikasi menu</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Tambah Variant
        </Button>
      </div>

      {/* Variants List */}
      <div className="space-y-4">
        {menuWithVariants.map((menu) => (
          <Card key={menu.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>{menu.name}</CardTitle>
                  <CardDescription>{menu.variants.length} variant tersedia</CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Variants */}
                <div>
                  <h4 className="font-semibold mb-2">Variant:</h4>
                  <div className="flex flex-wrap gap-2">
                    {menu.variants.map((variant, idx) => (
                      <Badge key={idx} variant="secondary" className="px-3 py-1">
                        {variant.name} - Rp {variant.price.toLocaleString()}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Modifiers */}
                <div>
                  <h4 className="font-semibold mb-2">Modifikasi:</h4>
                  <div className="flex flex-wrap gap-2">
                    {menu.modifiers.map((modifier, idx) => (
                      <Badge key={idx} variant="outline" className="px-3 py-1">
                        {modifier}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
