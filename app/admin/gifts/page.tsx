"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { ArrowLeft, CheckCircle, Gift, PackageCheck, RefreshCcw, Save, XCircle } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProtectedRoute } from "@/components/protected-route"
import { AuthService } from "@/lib/auth-service"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"

type GiftCatalogItem = {
  id: string
  name: string
  description: string
  category: string
  price: number | string
  currency: string
  image_url?: string | null
  is_premium: boolean
  requires_delivery: boolean
  active: boolean
  created_at?: string
}

type GiftOrder = {
  id: string
  status: string
  payment_status: string
  message?: string | null
  anonymous: boolean
  created_at: string
  gift_catalog?: GiftCatalogItem | null
  sender?: { first_name?: string | null; last_name?: string | null; email?: string | null } | null
  recipient?: { first_name?: string | null; last_name?: string | null; email?: string | null } | null
}

const emptyForm = {
  id: "",
  name: "",
  description: "",
  category: "Romantic",
  price: "0",
  currency: "USD",
  imageUrl: "",
  isPremium: false,
  requiresDelivery: false,
  active: true,
}

const formatPerson = (person?: GiftOrder["sender"]) => {
  if (!person) return "Unknown member"
  const name = `${person.first_name || ""} ${person.last_name || ""}`.trim()
  return name || person.email || "Unknown member"
}

export default function AdminGiftsPage() {
  const [catalog, setCatalog] = useState<GiftCatalogItem[]>([])
  const [orders, setOrders] = useState<GiftOrder[]>([])
  const [form, setForm] = useState(emptyForm)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState("")

  const activeCount = useMemo(() => catalog.filter((gift) => gift.active).length, [catalog])

  const loadGifts = async () => {
    setIsLoading(true)
    setError("")

    try {
      const { session } = await AuthService.getSession()
      if (!session?.access_token) throw new Error("Admin session not available")

      const response = await fetch("/api/admin/gifts", {
        headers: { Authorization: `Bearer ${session.access_token}` },
      })
      if (!response.ok) {
        const payload = await response.json().catch(() => null)
        throw new Error(payload?.error || "Failed to load gifts")
      }

      const payload = await response.json()
      setCatalog(Array.isArray(payload.catalog) ? payload.catalog : [])
      setOrders(Array.isArray(payload.orders) ? payload.orders : [])
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to load gifts")
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadGifts()
  }, [])

  const editGift = (gift: GiftCatalogItem) => {
    setForm({
      id: gift.id,
      name: gift.name,
      description: gift.description,
      category: gift.category,
      price: String(gift.price || 0),
      currency: gift.currency || "USD",
      imageUrl: gift.image_url || "",
      isPremium: Boolean(gift.is_premium),
      requiresDelivery: Boolean(gift.requires_delivery),
      active: Boolean(gift.active),
    })
  }

  const saveGift = async () => {
    setIsSaving(true)
    setError("")

    try {
      const { session } = await AuthService.getSession()
      if (!session?.access_token) throw new Error("Admin session not available")

      const response = await fetch("/api/admin/gifts", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${session.access_token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: form.id || undefined,
          name: form.name,
          description: form.description,
          category: form.category,
          price: Number(form.price || 0),
          currency: form.currency || "USD",
          imageUrl: form.imageUrl,
          isPremium: form.isPremium,
          requiresDelivery: form.requiresDelivery,
          active: form.active,
        }),
      })
      if (!response.ok) {
        const payload = await response.json().catch(() => null)
        throw new Error(payload?.error || "Failed to save gift")
      }

      const payload = await response.json()
      setCatalog((prev) => {
        const exists = prev.some((gift) => gift.id === payload.gift.id)
        return exists ? prev.map((gift) => (gift.id === payload.gift.id ? payload.gift : gift)) : [payload.gift, ...prev]
      })
      setForm(emptyForm)
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to save gift")
    } finally {
      setIsSaving(false)
    }
  }

  const updateOrder = async (orderId: string, status: string, paymentStatus?: string) => {
    setError("")

    try {
      const { session } = await AuthService.getSession()
      if (!session?.access_token) throw new Error("Admin session not available")

      const response = await fetch("/api/admin/gifts", {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${session.access_token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ orderId, status, paymentStatus }),
      })
      if (!response.ok) {
        const payload = await response.json().catch(() => null)
        throw new Error(payload?.error || "Failed to update order")
      }

      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId ? { ...order, status, payment_status: paymentStatus || order.payment_status } : order,
        ),
      )
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to update order")
    }
  }

  return (
    <ProtectedRoute requireAdmin>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <Navigation />
        <main className="container mx-auto px-4 py-8">
          <div className="mb-8 flex items-center gap-4">
            <Link href="/admin">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Gift Operations</h1>
              <p className="text-gray-600">Manage the real gift catalog, privacy-sensitive orders, and fulfillment.</p>
            </div>
          </div>

          {error && <div className="mb-6 rounded-md border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">{error}</div>}

          <div className="mb-6 grid gap-4 md:grid-cols-3">
            <Card className="border-0 bg-white/90 shadow-lg">
              <CardContent className="p-5">
                <p className="text-sm text-gray-600">Catalog items</p>
                <p className="text-3xl font-bold text-gray-900">{catalog.length}</p>
              </CardContent>
            </Card>
            <Card className="border-0 bg-white/90 shadow-lg">
              <CardContent className="p-5">
                <p className="text-sm text-gray-600">Active gifts</p>
                <p className="text-3xl font-bold text-emerald-700">{activeCount}</p>
              </CardContent>
            </Card>
            <Card className="border-0 bg-white/90 shadow-lg">
              <CardContent className="p-5">
                <p className="text-sm text-gray-600">Orders to review</p>
                <p className="text-3xl font-bold text-rose-700">{orders.filter((order) => order.status !== "fulfilled").length}</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
            <Card className="border-0 bg-white/90 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Gift className="h-5 w-5 text-rose-600" />
                  {form.id ? "Edit Gift" : "Add Gift"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="gift-name">Name</Label>
                  <Input id="gift-name" value={form.name} onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))} />
                </div>
                <div>
                  <Label htmlFor="gift-description">Description</Label>
                  <Textarea
                    id="gift-description"
                    value={form.description}
                    onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))}
                    rows={4}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="gift-category">Category</Label>
                    <Input
                      id="gift-category"
                      value={form.category}
                      onChange={(event) => setForm((prev) => ({ ...prev, category: event.target.value }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="gift-price">Price</Label>
                    <Input
                      id="gift-price"
                      type="number"
                      min="0"
                      step="0.01"
                      value={form.price}
                      onChange={(event) => setForm((prev) => ({ ...prev, price: event.target.value }))}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="gift-image">Image URL</Label>
                  <Input
                    id="gift-image"
                    value={form.imageUrl}
                    onChange={(event) => setForm((prev) => ({ ...prev, imageUrl: event.target.value }))}
                    placeholder="https://..."
                  />
                </div>
                <div className="grid gap-3">
                  <div className="flex items-center justify-between rounded-md border p-3">
                    <Label htmlFor="gift-premium">Premium only</Label>
                    <Switch id="gift-premium" checked={form.isPremium} onCheckedChange={(checked) => setForm((prev) => ({ ...prev, isPremium: checked }))} />
                  </div>
                  <div className="flex items-center justify-between rounded-md border p-3">
                    <Label htmlFor="gift-delivery">Requires delivery</Label>
                    <Switch
                      id="gift-delivery"
                      checked={form.requiresDelivery}
                      onCheckedChange={(checked) => setForm((prev) => ({ ...prev, requiresDelivery: checked }))}
                    />
                  </div>
                  <div className="flex items-center justify-between rounded-md border p-3">
                    <Label htmlFor="gift-active">Visible in app</Label>
                    <Switch id="gift-active" checked={form.active} onCheckedChange={(checked) => setForm((prev) => ({ ...prev, active: checked }))} />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button onClick={saveGift} disabled={isSaving} className="flex-1 bg-rose-600 hover:bg-rose-700">
                    <Save className="h-4 w-4 mr-2" />
                    {isSaving ? "Saving..." : "Save Gift"}
                  </Button>
                  {form.id && (
                    <Button variant="outline" onClick={() => setForm(emptyForm)}>
                      Clear
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card className="border-0 bg-white/90 shadow-lg">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Catalog</CardTitle>
                  <Button variant="outline" size="sm" onClick={loadGifts}>
                    <RefreshCcw className="h-4 w-4 mr-2" />
                    Refresh
                  </Button>
                </CardHeader>
                <CardContent>
                  {isLoading && <p className="text-gray-600">Loading gifts...</p>}
                  {!isLoading && catalog.length === 0 && <p className="text-gray-600">No catalog items yet.</p>}
                  <div className="grid gap-4 lg:grid-cols-2">
                    {catalog.map((gift) => (
                      <div key={gift.id} className="rounded-md border bg-white p-4">
                        <div className="flex gap-3">
                          <img src={gift.image_url || "/placeholder.jpg"} alt={gift.name} className="h-20 w-20 rounded-md object-cover" />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="font-semibold text-gray-900">{gift.name}</h3>
                              <Badge variant={gift.active ? "default" : "secondary"}>{gift.active ? "active" : "hidden"}</Badge>
                            </div>
                            <p className="line-clamp-2 text-sm text-gray-600">{gift.description}</p>
                            <p className="mt-2 text-sm font-semibold">
                              {gift.currency || "USD"} {Number(gift.price || 0).toFixed(2)}
                            </p>
                          </div>
                        </div>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <Badge variant="outline">{gift.category}</Badge>
                          {gift.is_premium && <Badge className="bg-amber-500">Premium</Badge>}
                          {gift.requires_delivery && <Badge className="bg-indigo-600">Delivery</Badge>}
                        </div>
                        <Button variant="outline" size="sm" className="mt-3" onClick={() => editGift(gift)}>
                          Edit
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 bg-white/90 shadow-lg">
                <CardHeader>
                  <CardTitle>Orders</CardTitle>
                </CardHeader>
                <CardContent>
                  {!isLoading && orders.length === 0 && <p className="text-gray-600">No gift orders yet.</p>}
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div key={order.id} className="rounded-md border bg-white p-4">
                        <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                          <div>
                            <h3 className="font-semibold text-gray-900">{order.gift_catalog?.name || "Gift order"}</h3>
                            <p className="text-sm text-gray-600">
                              {order.anonymous ? "Anonymous sender" : formatPerson(order.sender)} to {formatPerson(order.recipient)}
                            </p>
                            {order.message && <p className="mt-2 rounded-md bg-gray-50 p-2 text-sm text-gray-700">{order.message}</p>}
                          </div>
                          <div className="flex flex-wrap gap-2">
                            <Badge>{order.status}</Badge>
                            <Badge variant="outline">{order.payment_status}</Badge>
                          </div>
                        </div>
                        <div className="mt-4 flex flex-wrap gap-2">
                          <Button size="sm" variant="outline" onClick={() => updateOrder(order.id, "accepted")}>
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Accept
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => updateOrder(order.id, "paid", "paid")}>
                            Mark Paid
                          </Button>
                          <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700" onClick={() => updateOrder(order.id, "fulfilled")}>
                            <PackageCheck className="h-4 w-4 mr-1" />
                            Fulfilled
                          </Button>
                          <Button size="sm" className="bg-red-600 hover:bg-red-700" onClick={() => updateOrder(order.id, "rejected")}>
                            <XCircle className="h-4 w-4 mr-1" />
                            Reject
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => updateOrder(order.id, "refunded", "refunded")}>
                            Refunded
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </ProtectedRoute>
  )
}
