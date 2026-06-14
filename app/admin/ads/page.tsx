"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { CheckCircle, XCircle, Eye, Search, BarChart3, TrendingUp, DollarSign } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { ProtectedRoute } from "@/components/protected-route"
import AdPlacements from "@/components/ad-placements"
import GeoTargetingAnalytics from "@/components/geo-targeting-analytics"
import LocationTargetingWidget from "@/components/location-targeting-widget"
import SmartGeoRecommendations from "@/components/smart-geo-recommendations"

interface Ad {
  id: string
  title: string
  description: string
  imageUrl?: string
  targetUrl: string
  category: string
  plan: string
  price: number
  duration: string
  status: "pending" | "approved" | "rejected"
  submittedDate: string
  approvedDate?: string
  rejectedReason?: string
  paymentStatus: "paid" | "pending" | "failed"
  paymentId?: string
  advertiser: {
    name: string
    email: string
    company?: string
  }
  performance: {
    impressions: number
    clicks: number
    ctr: number
    conversions: number
  }
  targeting: {
    locations: string[]
    demographics: string[]
    interests: string[]
  }
}

// Mock data for demonstration
const mockAds: Ad[] = [
  {
    id: "1",
    title: "Luxury Fashion Collection",
    description: "Exclusive designer wear for elite clientele",
    imageUrl: "/placeholder.svg?height=200&width=300",
    targetUrl: "https://luxuryfashion.com",
    category: "Fashion & Design",
    plan: "Premium Banner",
    price: 149,
    duration: "30 days",
    status: "approved",
    submittedDate: "2024-01-10",
    approvedDate: "2024-01-11",
    paymentStatus: "paid",
    paymentId: "pay_123456",
    advertiser: {
      name: "Sophia Martinez",
      email: "sophia@example.com",
      company: "Elite Fashion House",
    },
    performance: {
      impressions: 15420,
      clicks: 892,
      ctr: 5.8,
      conversions: 47,
    },
    targeting: {
      locations: ["New York", "Los Angeles", "Miami"],
      demographics: ["25-45", "High Income"],
      interests: ["Fashion", "Luxury"],
    },
  },
  {
    id: "2",
    title: "Investment Banking Services",
    description: "Professional financial advisory for high-net-worth individuals",
    targetUrl: "https://elitefinance.com",
    category: "Finance & Investment",
    plan: "Elite Spotlight",
    price: 299,
    duration: "60 days",
    status: "pending",
    submittedDate: "2024-01-15",
    paymentStatus: "paid",
    paymentId: "pay_789012",
    advertiser: {
      name: "Michael Chen",
      email: "michael@elitefinance.com",
      company: "Elite Financial Group",
    },
    performance: {
      impressions: 0,
      clicks: 0,
      ctr: 0,
      conversions: 0,
    },
    targeting: {
      locations: ["New York", "San Francisco", "Chicago"],
      demographics: ["30-55", "Ultra High Income"],
      interests: ["Investment", "Finance", "Business"],
    },
  },
  {
    id: "3",
    title: "Luxury Real Estate",
    description: "Premium properties in exclusive locations",
    imageUrl: "/placeholder.svg?height=200&width=300",
    targetUrl: "https://luxuryrealestate.com",
    category: "Real Estate",
    plan: "Basic Banner",
    price: 99,
    duration: "30 days",
    status: "rejected",
    submittedDate: "2024-01-08",
    rejectedReason: "Image quality does not meet our standards",
    paymentStatus: "paid",
    paymentId: "pay_345678",
    advertiser: {
      name: "Isabella Rodriguez",
      email: "isabella@luxuryrealestate.com",
      company: "Premium Properties Inc.",
    },
    performance: {
      impressions: 0,
      clicks: 0,
      ctr: 0,
      conversions: 0,
    },
    targeting: {
      locations: ["Beverly Hills", "Manhattan", "Monaco"],
      demographics: ["35-65", "Ultra High Income"],
      interests: ["Real Estate", "Luxury Living"],
    },
  },
]

export default function AdminAdsPage() {
  const [ads, setAds] = useState<Ad[]>(mockAds)
  const [selectedAd, setSelectedAd] = useState<Ad | null>(null)
  const [filter, setFilter] = useState<"all" | "pending" | "approved" | "rejected">("all")
  const [searchTerm, setSearchTerm] = useState("")

  const filteredAds = ads.filter((ad) => {
    const matchesFilter = filter === "all" || ad.status === filter
    const matchesSearch =
      ad.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ad.advertiser.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ad.category.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const handleApproveAd = (adId: string) => {
    setAds((prev) =>
      prev.map((ad) =>
        ad.id === adId
          ? {
              ...ad,
              status: "approved" as const,
              approvedDate: new Date().toISOString().split("T")[0],
            }
          : ad,
      ),
    )
  }

  const handleRejectAd = (adId: string, reason: string) => {
    setAds((prev) =>
      prev.map((ad) =>
        ad.id === adId
          ? {
              ...ad,
              status: "rejected" as const,
              rejectedReason: reason,
            }
          : ad,
      ),
    )
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return <Badge className="bg-green-100 text-green-800">Approved</Badge>
      case "rejected":
        return <Badge className="bg-red-100 text-red-800">Rejected</Badge>
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const totalRevenue = ads.filter((ad) => ad.paymentStatus === "paid").reduce((sum, ad) => sum + ad.price, 0)

  const totalImpressions = ads.reduce((sum, ad) => sum + ad.performance.impressions, 0)
  const totalClicks = ads.reduce((sum, ad) => sum + ad.performance.clicks, 0)
  const averageCTR = totalImpressions > 0 ? (totalClicks / totalImpressions) * 100 : 0

  return (
    <ProtectedRoute requireAdmin>
      <div className="min-h-screen bg-gray-50">
        <Navigation />

        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Ad Management</h1>
              <p className="text-gray-600 mt-1">Manage advertisements and monitor performance</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                    <p className="text-2xl font-bold text-green-600">${totalRevenue}</p>
                  </div>
                  <DollarSign className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total Ads</p>
                    <p className="text-2xl font-bold text-blue-600">{ads.length}</p>
                  </div>
                  <BarChart3 className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Impressions</p>
                    <p className="text-2xl font-bold text-purple-600">{totalImpressions.toLocaleString()}</p>
                  </div>
                  <Eye className="h-8 w-8 text-purple-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Avg CTR</p>
                    <p className="text-2xl font-bold text-orange-600">{averageCTR.toFixed(1)}%</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-orange-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="ads" className="space-y-6">
            <TabsList>
              <TabsTrigger value="ads">Ad Management</TabsTrigger>
              <TabsTrigger value="placements">Ad Placements</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
              <TabsTrigger value="targeting">Geo Targeting</TabsTrigger>
            </TabsList>

            <TabsContent value="ads" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Advertisement Submissions</CardTitle>
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          placeholder="Search ads..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10 w-64"
                        />
                      </div>
                      <Select value={filter} onValueChange={(value: any) => setFilter(value)}>
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All</SelectItem>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="approved">Approved</SelectItem>
                          <SelectItem value="rejected">Rejected</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Ad Details</TableHead>
                        <TableHead>Advertiser</TableHead>
                        <TableHead>Plan</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Performance</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredAds.map((ad) => (
                        <TableRow key={ad.id}>
                          <TableCell>
                            <div className="flex items-start gap-3">
                              {ad.imageUrl && (
                                <img
                                  src={ad.imageUrl || "/placeholder.svg"}
                                  alt={ad.title}
                                  className="w-16 h-12 object-cover rounded"
                                />
                              )}
                              <div>
                                <p className="font-medium">{ad.title}</p>
                                <p className="text-sm text-gray-600">{ad.category}</p>
                                <p className="text-xs text-gray-500">
                                  Submitted: {new Date(ad.submittedDate).toLocaleDateString()}
                                </p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div>
                              <p className="font-medium">{ad.advertiser.name}</p>
                              <p className="text-sm text-gray-600">{ad.advertiser.email}</p>
                              {ad.advertiser.company && (
                                <p className="text-xs text-gray-500">{ad.advertiser.company}</p>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div>
                              <p className="font-medium">{ad.plan}</p>
                              <p className="text-sm text-gray-600">${ad.price}</p>
                              <p className="text-xs text-gray-500">{ad.duration}</p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              {getStatusBadge(ad.status)}
                              {ad.status === "rejected" && ad.rejectedReason && (
                                <p className="text-xs text-red-600">{ad.rejectedReason}</p>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm">
                              <p>
                                <span className="font-medium">{ad.performance.impressions.toLocaleString()}</span>{" "}
                                impressions
                              </p>
                              <p>
                                <span className="font-medium">{ad.performance.clicks}</span> clicks
                              </p>
                              <p>
                                <span className="font-medium">{ad.performance.ctr}%</span> CTR
                              </p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button variant="outline" size="sm" onClick={() => setSelectedAd(ad)}>
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="max-w-2xl">
                                  <DialogHeader>
                                    <DialogTitle>Ad Details</DialogTitle>
                                    <DialogDescription>Review and manage this advertisement</DialogDescription>
                                  </DialogHeader>
                                  {selectedAd && (
                                    <div className="space-y-4">
                                      <div className="grid grid-cols-2 gap-4">
                                        <div>
                                          <Label>Title</Label>
                                          <p className="font-medium">{selectedAd.title}</p>
                                        </div>
                                        <div>
                                          <Label>Category</Label>
                                          <p>{selectedAd.category}</p>
                                        </div>
                                      </div>
                                      <div>
                                        <Label>Description</Label>
                                        <p>{selectedAd.description}</p>
                                      </div>
                                      <div className="grid grid-cols-2 gap-4">
                                        <div>
                                          <Label>Target URL</Label>
                                          <p className="text-blue-600">{selectedAd.targetUrl}</p>
                                        </div>
                                        <div>
                                          <Label>Plan</Label>
                                          <p>
                                            {selectedAd.plan} - ${selectedAd.price}
                                          </p>
                                        </div>
                                      </div>
                                      {selectedAd.imageUrl && (
                                        <div>
                                          <Label>Image</Label>
                                          <img
                                            src={selectedAd.imageUrl || "/placeholder.svg"}
                                            alt={selectedAd.title}
                                            className="w-full h-48 object-cover rounded mt-2"
                                          />
                                        </div>
                                      )}
                                      {selectedAd.status === "pending" && (
                                        <div className="flex gap-2 pt-4">
                                          <Button
                                            onClick={() => handleApproveAd(selectedAd.id)}
                                            className="bg-green-600 hover:bg-green-700"
                                          >
                                            <CheckCircle className="h-4 w-4 mr-2" />
                                            Approve
                                          </Button>
                                          <Dialog>
                                            <DialogTrigger asChild>
                                              <Button variant="destructive">
                                                <XCircle className="h-4 w-4 mr-2" />
                                                Reject
                                              </Button>
                                            </DialogTrigger>
                                            <DialogContent>
                                              <DialogHeader>
                                                <DialogTitle>Reject Advertisement</DialogTitle>
                                                <DialogDescription>
                                                  Please provide a reason for rejecting this ad
                                                </DialogDescription>
                                              </DialogHeader>
                                              <div className="space-y-4">
                                                <Textarea placeholder="Reason for rejection..." id="rejection-reason" />
                                                <Button
                                                  onClick={() => {
                                                    const reason = (
                                                      document.getElementById("rejection-reason") as HTMLTextAreaElement
                                                    )?.value
                                                    if (reason) {
                                                      handleRejectAd(selectedAd.id, reason)
                                                    }
                                                  }}
                                                  variant="destructive"
                                                  className="w-full"
                                                >
                                                  Reject Ad
                                                </Button>
                                              </div>
                                            </DialogContent>
                                          </Dialog>
                                        </div>
                                      )}
                                    </div>
                                  )}
                                </DialogContent>
                              </Dialog>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="placements">
              <AdPlacements />
            </TabsContent>

            <TabsContent value="analytics" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Geo-Targeting Analytics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <GeoTargetingAnalytics />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Location Targeting</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <LocationTargetingWidget />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Smart Recommendations</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <SmartGeoRecommendations />
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="targeting">
              <LocationTargetingWidget />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </ProtectedRoute>
  )
}
