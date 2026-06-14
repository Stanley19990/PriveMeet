"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  CheckCircle,
  XCircle,
  Eye,
  Clock,
  DollarSign,
  Calendar,
  MapPin,
  Users,
  Target,
  Search,
  Filter,
} from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProtectedRoute } from "@/components/protected-route"
import { toast } from "sonner"

interface PendingAd {
  id: string
  title: string
  description: string
  submittedBy: {
    id: string
    name: string
    email: string
    membershipType: string
  }
  submittedDate: string
  price: number
  duration: string
  category: string
  targetAudience: string
  location: string
  imageUrl?: string
  status: "pending" | "approved" | "rejected"
  paymentStatus: "paid" | "pending"
  rejectionReason?: string
}

export default function AdApprovalPage() {
  const [pendingAds, setPendingAds] = useState<PendingAd[]>([
    {
      id: "1",
      title: "Luxury Real Estate Consultation",
      description:
        "Premium real estate services for high-net-worth individuals. Specializing in luxury properties in Manhattan and Beverly Hills.",
      submittedBy: {
        id: "user1",
        name: "Sarah Johnson",
        email: "sarah@luxuryrealty.com",
        membershipType: "premium",
      },
      submittedDate: "2024-01-20T10:30:00Z",
      price: 299,
      duration: "30 days",
      category: "Real Estate",
      targetAudience: "Premium Members",
      location: "New York, United States",
      imageUrl: "/placeholder.svg?height=200&width=300",
      status: "pending",
      paymentStatus: "paid",
    },
    {
      id: "2",
      title: "Executive Coaching Services",
      description:
        "Professional coaching for C-level executives and entrepreneurs. Transform your leadership skills and business acumen.",
      submittedBy: {
        id: "user2",
        name: "Michael Chen",
        email: "michael@execcoach.com",
        membershipType: "premium",
      },
      submittedDate: "2024-01-19T14:15:00Z",
      price: 199,
      duration: "14 days",
      category: "Professional Services",
      targetAudience: "All Users",
      location: "Los Angeles, United States",
      status: "pending",
      paymentStatus: "paid",
    },
    {
      id: "3",
      title: "Investment Advisory Services",
      description: "Expert investment advice for individuals and businesses looking to grow their wealth.",
      submittedBy: {
        id: "user3",
        name: "John Doe",
        email: "john@investmentadvisory.com",
        membershipType: "standard",
      },
      submittedDate: "2024-01-18T09:45:00Z",
      price: 149,
      duration: "7 days",
      category: "Financial Services",
      targetAudience: "Standard Members",
      location: "Chicago, United States",
      imageUrl: "/placeholder.svg?height=200&width=300",
      status: "pending",
      paymentStatus: "pending",
    },
    {
      id: "4",
      title: "Luxury Fashion Boutique",
      description: "Exclusive designer clothing and accessories for the sophisticated elite.",
      submittedBy: {
        id: "user4",
        name: "Isabella Martinez",
        email: "isabella@luxfashion.com",
        membershipType: "premium",
      },
      submittedDate: "2024-01-17T16:20:00Z",
      price: 399,
      duration: "21 days",
      category: "Fashion",
      targetAudience: "Premium Members",
      location: "Miami, United States",
      status: "pending",
      paymentStatus: "paid",
    },
    {
      id: "5",
      title: "Private Jet Charter Services",
      description: "Luxury private jet rentals for business and leisure travel worldwide.",
      submittedBy: {
        id: "user5",
        name: "Robert Williams",
        email: "robert@privatejet.com",
        membershipType: "premium",
      },
      submittedDate: "2024-01-16T11:45:00Z",
      price: 599,
      duration: "45 days",
      category: "Travel",
      targetAudience: "VIP Members",
      location: "Las Vegas, United States",
      imageUrl: "/placeholder.svg?height=200&width=300",
      status: "pending",
      paymentStatus: "paid",
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedAd, setSelectedAd] = useState<PendingAd | null>(null)
  const [rejectionReason, setRejectionReason] = useState("")

  const handleApprove = (adId: string) => {
    setPendingAds((prev) => prev.map((ad) => (ad.id === adId ? { ...ad, status: "approved" as const } : ad)))
    toast.success("Ad approved successfully!")
    setSelectedAd(null)
  }

  const handleReject = (adId: string, reason: string) => {
    setPendingAds((prev) =>
      prev.map((ad) => (ad.id === adId ? { ...ad, status: "rejected" as const, rejectionReason: reason } : ad)),
    )
    toast.success("Ad rejected with reason provided")
    setSelectedAd(null)
    setRejectionReason("")
  }

  const filteredAds = pendingAds.filter((ad) => {
    const matchesSearch =
      ad.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ad.submittedBy.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ad.category.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || ad.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge className="bg-orange-100 text-orange-600">Pending Review</Badge>
      case "approved":
        return <Badge className="bg-green-100 text-green-600">Approved</Badge>
      case "rejected":
        return <Badge className="bg-red-100 text-red-600">Rejected</Badge>
      default:
        return <Badge>Unknown</Badge>
    }
  }

  const getPaymentBadge = (status: string) => {
    switch (status) {
      case "paid":
        return <Badge className="bg-green-500 text-white">Paid</Badge>
      case "pending":
        return <Badge className="bg-yellow-500 text-white">Payment Pending</Badge>
      default:
        return <Badge>Unknown</Badge>
    }
  }

  return (
    <ProtectedRoute requireAdmin>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <Navigation />

        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 to-blue-600 bg-clip-text text-transparent mb-2">
              Ad Approval Center
            </h1>
            <p className="text-gray-600">Review and approve submitted advertisements</p>
          </div>

          {/* Filters */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Filters & Search
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <Label htmlFor="search">Search Ads</Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="search"
                      placeholder="Search by title, advertiser, or category..."
                      className="pl-10"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
                <div className="w-full md:w-48">
                  <Label htmlFor="status">Filter by Status</Label>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All statuses" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Statuses</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="approved">Approved</SelectItem>
                      <SelectItem value="rejected">Rejected</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-orange-600" />
                  <span className="text-sm font-medium">Pending</span>
                </div>
                <p className="text-2xl font-bold text-orange-600">
                  {pendingAds.filter((ad) => ad.status === "pending").length}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm font-medium">Approved</span>
                </div>
                <p className="text-2xl font-bold text-green-600">
                  {pendingAds.filter((ad) => ad.status === "approved").length}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <XCircle className="h-4 w-4 text-red-600" />
                  <span className="text-sm font-medium">Rejected</span>
                </div>
                <p className="text-2xl font-bold text-red-600">
                  {pendingAds.filter((ad) => ad.status === "rejected").length}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-blue-600" />
                  <span className="text-sm font-medium">Total Revenue</span>
                </div>
                <p className="text-2xl font-bold text-blue-600">
                  ${pendingAds.filter((ad) => ad.paymentStatus === "paid").reduce((sum, ad) => sum + ad.price, 0)}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Ads List */}
          <div className="space-y-4">
            {filteredAds.map((ad) => (
              <Card key={ad.id} className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row gap-6">
                    {/* Ad Image */}
                    <div className="w-full lg:w-48 h-32 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg overflow-hidden">
                      {ad.imageUrl ? (
                        <img
                          src={ad.imageUrl || "/placeholder.svg"}
                          alt={ad.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400">
                          <Target className="h-8 w-8" />
                        </div>
                      )}
                    </div>

                    {/* Ad Details */}
                    <div className="flex-1">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 mb-2">{ad.title}</h3>
                          <p className="text-gray-600 mb-3 line-clamp-2">{ad.description}</p>
                        </div>
                        <div className="flex gap-2 mb-4 md:mb-0">
                          {getStatusBadge(ad.status)}
                          {getPaymentBadge(ad.paymentStatus)}
                        </div>
                      </div>

                      {/* Ad Info Grid */}
                      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                        <div className="flex items-center gap-2 text-sm">
                          <Users className="h-4 w-4 text-gray-400" />
                          <span className="text-gray-600">By: {ad.submittedBy.name}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <DollarSign className="h-4 w-4 text-gray-400" />
                          <span className="text-gray-600">${ad.price}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="text-gray-600">{ad.duration}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <MapPin className="h-4 w-4 text-gray-400" />
                          <span className="text-gray-600">{ad.location}</span>
                        </div>
                      </div>

                      {/* Additional Info */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        <Badge variant="outline">{ad.category}</Badge>
                        <Badge variant="outline">{ad.targetAudience}</Badge>
                        <Badge variant="outline">{ad.submittedBy.membershipType}</Badge>
                      </div>

                      {/* Rejection Reason */}
                      {ad.status === "rejected" && ad.rejectionReason && (
                        <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
                          <p className="text-sm text-red-600">
                            <strong>Rejection Reason:</strong> {ad.rejectionReason}
                          </p>
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex gap-3">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setSelectedAd(ad)}
                              className="flex items-center gap-2"
                            >
                              <Eye className="h-4 w-4" />
                              View Details
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>{selectedAd?.title}</DialogTitle>
                              <DialogDescription>Review advertisement details and take action</DialogDescription>
                            </DialogHeader>
                            {selectedAd && (
                              <div className="space-y-4">
                                <div className="grid md:grid-cols-2 gap-4">
                                  <div>
                                    <h4 className="font-semibold mb-2">Advertiser Information</h4>
                                    <div className="space-y-1 text-sm">
                                      <p>
                                        <strong>Name:</strong> {selectedAd.submittedBy.name}
                                      </p>
                                      <p>
                                        <strong>Email:</strong> {selectedAd.submittedBy.email}
                                      </p>
                                      <p>
                                        <strong>Membership:</strong> {selectedAd.submittedBy.membershipType}
                                      </p>
                                    </div>
                                  </div>
                                  <div>
                                    <h4 className="font-semibold mb-2">Ad Details</h4>
                                    <div className="space-y-1 text-sm">
                                      <p>
                                        <strong>Price:</strong> ${selectedAd.price}
                                      </p>
                                      <p>
                                        <strong>Duration:</strong> {selectedAd.duration}
                                      </p>
                                      <p>
                                        <strong>Category:</strong> {selectedAd.category}
                                      </p>
                                      <p>
                                        <strong>Target:</strong> {selectedAd.targetAudience}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                                <div>
                                  <h4 className="font-semibold mb-2">Description</h4>
                                  <p className="text-sm text-gray-600">{selectedAd.description}</p>
                                </div>

                                {selectedAd.status === "pending" && (
                                  <div className="space-y-4">
                                    <div>
                                      <Label htmlFor="rejection-reason">Rejection Reason (if rejecting)</Label>
                                      <Textarea
                                        id="rejection-reason"
                                        placeholder="Provide a reason for rejection..."
                                        value={rejectionReason}
                                        onChange={(e) => setRejectionReason(e.target.value)}
                                        rows={3}
                                      />
                                    </div>
                                    <div className="flex gap-3">
                                      <Button
                                        onClick={() => handleApprove(selectedAd.id)}
                                        className="flex-1 bg-green-600 hover:bg-green-700"
                                      >
                                        <CheckCircle className="h-4 w-4 mr-2" />
                                        Approve Ad
                                      </Button>
                                      <Button
                                        onClick={() => handleReject(selectedAd.id, rejectionReason)}
                                        variant="destructive"
                                        className="flex-1"
                                        disabled={!rejectionReason.trim()}
                                      >
                                        <XCircle className="h-4 w-4 mr-2" />
                                        Reject Ad
                                      </Button>
                                    </div>
                                  </div>
                                )}
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>

                        {ad.status === "pending" && (
                          <>
                            <Button
                              size="sm"
                              onClick={() => handleApprove(ad.id)}
                              className="bg-green-600 hover:bg-green-700 flex items-center gap-2"
                            >
                              <CheckCircle className="h-4 w-4" />
                              Approve
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => {
                                setSelectedAd(ad)
                                // Open dialog for rejection reason
                              }}
                              className="flex items-center gap-2"
                            >
                              <XCircle className="h-4 w-4" />
                              Reject
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredAds.length === 0 && (
            <Card>
              <CardContent className="p-8 text-center">
                <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-600 mb-2">No ads found</h3>
                <p className="text-gray-500">No advertisements match your current filters.</p>
              </CardContent>
            </Card>
          )}
        </div>

        <Footer />
      </div>
    </ProtectedRoute>
  )
}
