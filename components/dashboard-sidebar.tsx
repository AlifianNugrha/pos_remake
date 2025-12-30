"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Store,
  ChefHat,
  Package,
  CreditCard,
  BarChart3,
  Users,
  Settings,
  Home,
  Receipt,
  ShoppingBag,
  ChevronDown,
  ChevronRight,
} from "lucide-react"

interface SubMenuItem {
  title: string
  href: string
  badge?: string
}

interface MenuItem {
  title: string
  icon: any
  href?: string
  badge?: string
  submenu?: SubMenuItem[]
}

const menuItems: MenuItem[] = [
  {
    title: "Beranda",
    icon: Home,
    href: "/dashboard",
  },
  {
    title: "POS Kasir",
    icon: Store,
    href: "/dashboard/pos",
    badge: "Live",
  },
  {
    title: "Kitchen Display",
    icon: ChefHat,
    href: "/dashboard/kitchen",
  },
  {
    title: "Transaksi",
    icon: Receipt,
    submenu: [
      { title: "Semua Transaksi", href: "/dashboard/transactions" },
      { title: "Riwayat Penjualan", href: "/dashboard/transactions/history" },
      { title: "Refund & Pembatalan", href: "/dashboard/transactions/refunds" },
    ],
  },
  {
    title: "Menu & Produk",
    icon: ShoppingBag,
    submenu: [
      { title: "Daftar Menu", href: "/dashboard/menu" },
      { title: "Kategori Produk", href: "/dashboard/menu/categories" },
      { title: "Variant & Modifikasi", href: "/dashboard/menu/variants" },
    ],
  },
  {
    title: "Inventory",
    icon: Package,
    submenu: [
      { title: "Stok Barang", href: "/dashboard/inventory" },
      { title: "Stok Opname", href: "/dashboard/inventory/opname" },
      { title: "Supplier", href: "/dashboard/inventory/suppliers" },
      { title: "Purchase Order", href: "/dashboard/inventory/purchase-orders" },
    ],
  },
  {
    title: "Pembayaran",
    icon: CreditCard,
    submenu: [
      { title: "Metode Pembayaran", href: "/dashboard/payment" },
      { title: "Riwayat Pembayaran", href: "/dashboard/payment/history" },
      { title: "Rekonsiliasi", href: "/dashboard/payment/reconciliation" },
    ],
  },
  {
    title: "Analytics",
    icon: BarChart3,
    submenu: [
      { title: "Dashboard Analytics", href: "/dashboard/analytics" },
      { title: "Laporan Penjualan", href: "/dashboard/analytics/sales" },
      { title: "Performa Produk", href: "/dashboard/analytics/products" },
      { title: "Trend & Prediksi", href: "/dashboard/analytics/trends" },
    ],
  },
  {
    title: "CRM & Loyalty",
    icon: Users,
    submenu: [
      { title: "Customer Database", href: "/dashboard/crm" },
      { title: "Program Loyalty", href: "/dashboard/crm/loyalty" },
      { title: "Promosi & Voucher", href: "/dashboard/crm/promotions" },
      { title: "Feedback Pelanggan", href: "/dashboard/crm/feedback" },
    ],
  },
  {
    title: "Pengaturan",
    icon: Settings,
    submenu: [
      { title: "Pengaturan Toko", href: "/dashboard/settings" },
      { title: "Manajemen Pengguna", href: "/dashboard/settings/users" },
      { title: "Shift & Kasir", href: "/dashboard/settings/shifts" },
      { title: "Printer & Perangkat", href: "/dashboard/settings/devices" },
    ],
  },
]

export function DashboardSidebar() {
  const pathname = usePathname()
  const [expandedMenus, setExpandedMenus] = useState<string[]>([])

  const toggleMenu = (title: string) => {
    setExpandedMenus((prev) => (prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]))
  }

  const isMenuActive = (item: MenuItem) => {
    if (item.href) {
      return pathname === item.href || pathname.startsWith(item.href + "/")
    }
    if (item.submenu) {
      return item.submenu.some((sub) => pathname === sub.href || pathname.startsWith(sub.href + "/"))
    }
    return false
  }

  return (
    <div className="flex flex-col h-full bg-card border-r">
      {/* Logo */}
      <div className="p-6 border-b">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
            <Store className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-bold text-xl">RestoPOS</h1>
            <p className="text-xs text-muted-foreground">Admin Dashboard</p>
          </div>
        </Link>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 overflow-y-auto p-4">
        <div className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = isMenuActive(item)
            const isExpanded = expandedMenus.includes(item.title)

            return (
              <div key={item.title}>
                {/* Main Menu Item */}
                {item.href ? (
                  <Link href={item.href}>
                    <Button
                      variant={isActive ? "default" : "ghost"}
                      className={cn(
                        "w-full justify-start gap-3 h-11",
                        isActive ? "bg-primary text-primary-foreground" : "hover:bg-accent",
                      )}
                    >
                      <Icon className="h-5 w-5 shrink-0" />
                      <span className="flex-1 text-left">{item.title}</span>
                      {item.badge && (
                        <Badge variant={isActive ? "secondary" : "default"} className="h-5 px-2">
                          {item.badge}
                        </Badge>
                      )}
                    </Button>
                  </Link>
                ) : (
                  <Button
                    variant={isActive ? "default" : "ghost"}
                    onClick={() => toggleMenu(item.title)}
                    className={cn(
                      "w-full justify-start gap-3 h-11",
                      isActive ? "bg-primary text-primary-foreground" : "hover:bg-accent",
                    )}
                  >
                    <Icon className="h-5 w-5 shrink-0" />
                    <span className="flex-1 text-left">{item.title}</span>
                    {isExpanded ? (
                      <ChevronDown className="h-4 w-4 shrink-0" />
                    ) : (
                      <ChevronRight className="h-4 w-4 shrink-0" />
                    )}
                  </Button>
                )}

                {/* Submenu Items */}
                {item.submenu && isExpanded && (
                  <div className="ml-4 mt-1 space-y-1 border-l-2 border-border pl-2">
                    {item.submenu.map((subItem) => {
                      const isSubActive = pathname === subItem.href || pathname.startsWith(subItem.href + "/")

                      return (
                        <Link key={subItem.href} href={subItem.href}>
                          <Button
                            variant={isSubActive ? "secondary" : "ghost"}
                            size="sm"
                            className={cn("w-full justify-start gap-2 h-9 text-sm", isSubActive && "bg-secondary")}
                          >
                            <span className="flex-1 text-left">{subItem.title}</span>
                            {subItem.badge && (
                              <Badge variant="outline" className="h-5 px-2 text-xs">
                                {subItem.badge}
                              </Badge>
                            )}
                          </Button>
                        </Link>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </nav>

      {/* User Info */}
      <div className="p-4 border-t">
        <div className="flex items-center gap-3 p-3 rounded-lg bg-accent">
          <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-semibold">
            A
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-sm truncate">Admin Resto</p>
            <p className="text-xs text-muted-foreground truncate">admin@resto.com</p>
          </div>
        </div>
      </div>
    </div>
  )
}
