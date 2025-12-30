"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Save, Store, Bell, Mail } from "lucide-react"

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Pengaturan Toko</h1>
          <p className="text-muted-foreground">Konfigurasi dan pengaturan sistem POS</p>
        </div>
        <Button>
          <Save className="h-4 w-4 mr-2" />
          Simpan Perubahan
        </Button>
      </div>

      {/* Store Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Store className="h-5 w-5" />
            Informasi Toko
          </CardTitle>
          <CardDescription>Data dasar tentang restoran Anda</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="storeName">Nama Toko</Label>
              <Input id="storeName" defaultValue="Resto Nusantara" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Nomor Telepon</Label>
              <Input id="phone" defaultValue="021-1234567" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="address">Alamat</Label>
            <Textarea id="address" defaultValue="Jl. Sudirman No. 123, Jakarta" />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue="info@restonusantara.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="taxId">NPWP</Label>
              <Input id="taxId" defaultValue="12.345.678.9-012.000" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Operational Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Pengaturan Operasional</CardTitle>
          <CardDescription>Jam operasional dan konfigurasi bisnis</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="openTime">Jam Buka</Label>
              <Input id="openTime" type="time" defaultValue="08:00" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="closeTime">Jam Tutup</Label>
              <Input id="closeTime" type="time" defaultValue="22:00" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="taxRate">Tarif Pajak (%)</Label>
            <Input id="taxRate" type="number" defaultValue="10" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="serviceCharge">Service Charge (%)</Label>
            <Input id="serviceCharge" type="number" defaultValue="5" />
          </div>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Pengaturan Notifikasi
          </CardTitle>
          <CardDescription>Kelola notifikasi dan alert sistem</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Notifikasi Order Baru</Label>
              <p className="text-sm text-muted-foreground">Terima notifikasi saat ada order masuk</p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Alert Stok Rendah</Label>
              <p className="text-sm text-muted-foreground">Notifikasi saat stok hampir habis</p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Laporan Harian</Label>
              <p className="text-sm text-muted-foreground">Email laporan penjualan harian</p>
            </div>
            <Switch />
          </div>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Notifikasi Feedback</Label>
              <p className="text-sm text-muted-foreground">Alert saat ada review baru dari customer</p>
            </div>
            <Switch defaultChecked />
          </div>
        </CardContent>
      </Card>

      {/* Email Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mail className="h-5 w-5" />
            Pengaturan Email
          </CardTitle>
          <CardDescription>Konfigurasi email untuk struk dan notifikasi</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="receiptEmail">Email untuk Struk Digital</Label>
            <Input id="receiptEmail" type="email" defaultValue="receipt@restonusantara.com" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="supportEmail">Email Support</Label>
            <Input id="supportEmail" type="email" defaultValue="support@restonusantara.com" />
          </div>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Auto-send Receipt</Label>
              <p className="text-sm text-muted-foreground">Kirim struk otomatis via email</p>
            </div>
            <Switch defaultChecked />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
