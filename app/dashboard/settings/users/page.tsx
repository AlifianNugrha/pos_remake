"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, UserCog, Shield, Edit, Trash2 } from "lucide-react"

const users = [
  {
    id: "1",
    name: "Admin Utama",
    email: "admin@resto.com",
    role: "Admin",
    status: "active",
    lastLogin: "2024-01-15 14:30",
  },
  {
    id: "2",
    name: "Manager A",
    email: "manager.a@resto.com",
    role: "Manager",
    status: "active",
    lastLogin: "2024-01-15 12:15",
  },
  {
    id: "3",
    name: "Kasir Siti",
    email: "siti@resto.com",
    role: "Cashier",
    status: "active",
    lastLogin: "2024-01-15 14:25",
  },
  {
    id: "4",
    name: "Kasir Budi",
    email: "budi@resto.com",
    role: "Cashier",
    status: "active",
    lastLogin: "2024-01-15 13:45",
  },
]

const roleColors = {
  Admin: "destructive",
  Manager: "default",
  Cashier: "secondary",
} as const

export default function UsersPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Manajemen Pengguna</h1>
          <p className="text-muted-foreground">Kelola akses dan role pengguna sistem</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Tambah Pengguna
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <UserCog className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{users.length}</div>
            <p className="text-xs text-muted-foreground">Pengguna aktif</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Admin</CardTitle>
            <Shield className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{users.filter((u) => u.role === "Admin").length}</div>
            <p className="text-xs text-muted-foreground">Full access</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Manager</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{users.filter((u) => u.role === "Manager").length}</div>
            <p className="text-xs text-muted-foreground">Management access</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cashier</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{users.filter((u) => u.role === "Cashier").length}</div>
            <p className="text-xs text-muted-foreground">POS access</p>
          </CardContent>
        </Card>
      </div>

      {/* Users Table */}
      <Card>
        <CardHeader>
          <CardTitle>Daftar Pengguna</CardTitle>
          <CardDescription>Kelola semua pengguna dan permission mereka</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nama</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Last Login</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-[100px]">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>
                      <Badge variant={roleColors[user.role as keyof typeof roleColors]}>{user.role}</Badge>
                    </TableCell>
                    <TableCell className="text-sm">{user.lastLogin}</TableCell>
                    <TableCell>
                      <Badge variant="default">Aktif</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="icon">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="text-red-600">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Permissions Info */}
      <Card>
        <CardHeader>
          <CardTitle>Role & Permissions</CardTitle>
          <CardDescription>Penjelasan akses untuk setiap role</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex gap-4 p-4 rounded-lg border">
              <Badge variant="destructive" className="h-fit">
                Admin
              </Badge>
              <div>
                <h4 className="font-semibold mb-1">Administrator</h4>
                <p className="text-sm text-muted-foreground">
                  Full access ke semua fitur: POS, inventory, analytics, settings, user management
                </p>
              </div>
            </div>
            <div className="flex gap-4 p-4 rounded-lg border">
              <Badge variant="default" className="h-fit">
                Manager
              </Badge>
              <div>
                <h4 className="font-semibold mb-1">Manager</h4>
                <p className="text-sm text-muted-foreground">
                  Akses ke POS, inventory, analytics, laporan. Tidak bisa mengubah settings & users
                </p>
              </div>
            </div>
            <div className="flex gap-4 p-4 rounded-lg border">
              <Badge variant="secondary" className="h-fit">
                Cashier
              </Badge>
              <div>
                <h4 className="font-semibold mb-1">Kasir</h4>
                <p className="text-sm text-muted-foreground">
                  Akses terbatas ke POS dan transaksi saja. Tidak bisa akses inventory & settings
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
