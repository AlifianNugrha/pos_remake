"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, Printer, Monitor, CheckCircle2, XCircle } from "lucide-react"

const devices = [
  {
    id: "1",
    name: "Receipt Printer 1",
    type: "Printer",
    location: "Kasir Depan",
    status: "online",
    ip: "192.168.1.101",
    lastUsed: "2024-01-15 14:30",
  },
  {
    id: "2",
    name: "Kitchen Display 1",
    type: "Display",
    location: "Dapur Utama",
    status: "online",
    ip: "192.168.1.102",
    lastUsed: "2024-01-15 14:28",
  },
  {
    id: "3",
    name: "Receipt Printer 2",
    type: "Printer",
    location: "Kasir Belakang",
    status: "offline",
    ip: "192.168.1.103",
    lastUsed: "2024-01-14 22:00",
  },
]

export default function DevicesPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Printer & Perangkat</h1>
          <p className="text-muted-foreground">Kelola perangkat yang terhubung ke POS</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Tambah Perangkat
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Devices</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{devices.length}</div>
            <p className="text-xs text-muted-foreground">Perangkat terdaftar</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Online</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-500">
              {devices.filter((d) => d.status === "online").length}
            </div>
            <p className="text-xs text-muted-foreground">Perangkat aktif</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Printers</CardTitle>
            <Printer className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{devices.filter((d) => d.type === "Printer").length}</div>
            <p className="text-xs text-muted-foreground">Receipt printers</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Displays</CardTitle>
            <Monitor className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{devices.filter((d) => d.type === "Display").length}</div>
            <p className="text-xs text-muted-foreground">Kitchen displays</p>
          </CardContent>
        </Card>
      </div>

      {/* Devices Table */}
      <Card>
        <CardHeader>
          <CardTitle>Daftar Perangkat</CardTitle>
          <CardDescription>Semua perangkat yang terhubung ke sistem POS</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nama Perangkat</TableHead>
                  <TableHead>Tipe</TableHead>
                  <TableHead>Lokasi</TableHead>
                  <TableHead>IP Address</TableHead>
                  <TableHead>Last Used</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {devices.map((device) => {
                  const TypeIcon = device.type === "Printer" ? Printer : Monitor
                  return (
                    <TableRow key={device.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <TypeIcon className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">{device.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{device.type}</Badge>
                      </TableCell>
                      <TableCell>{device.location}</TableCell>
                      <TableCell className="font-mono text-sm">{device.ip}</TableCell>
                      <TableCell className="text-sm">{device.lastUsed}</TableCell>
                      <TableCell>
                        <Badge variant={device.status === "online" ? "default" : "destructive"}>
                          {device.status === "online" ? (
                            <>
                              <CheckCircle2 className="h-3 w-3 mr-1 text-emerald-500" />
                              Online
                            </>
                          ) : (
                            <>
                              <XCircle className="h-3 w-3 mr-1 text-red-500" />
                              Offline
                            </>
                          )}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button variant="outline" size="sm">
                          Test Print
                        </Button>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Printer Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Pengaturan Printer</CardTitle>
          <CardDescription>Konfigurasi format dan layout struk</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="p-4 rounded-lg border space-y-2">
              <h4 className="font-semibold">Receipt Printer</h4>
              <p className="text-sm text-muted-foreground">Format: 58mm thermal paper</p>
              <p className="text-sm text-muted-foreground">Include: Logo, QR Code, Footer</p>
              <Button variant="outline" size="sm" className="mt-2 bg-transparent">
                Edit Template
              </Button>
            </div>
            <div className="p-4 rounded-lg border space-y-2">
              <h4 className="font-semibold">Kitchen Printer</h4>
              <p className="text-sm text-muted-foreground">Format: 80mm thermal paper</p>
              <p className="text-sm text-muted-foreground">Show: Table, Items, Special Notes</p>
              <Button variant="outline" size="sm" className="mt-2 bg-transparent">
                Edit Template
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
