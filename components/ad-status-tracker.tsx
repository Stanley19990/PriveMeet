"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, CheckCircle, XCircle, Eye, Calendar, DollarSign, AlertCircle, Megaphone } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"

interface AdStatus {
  id: string
  title: string
  description: string
  status: "pending" | "approved" | "rejected"
  submittedDate: string
  approvedDate?: string
  rejectedReason?: string
  price: number
  duration: string
  views?: number
  clicks?: number
}

export function AdStatusTracker() {
  const { user } = useAuth()

  // Mock ad data - in real app this would come from user's submitted ads
  const userAds: AdStatus[] = [
    {
      id: "1",
      title: "Luxury Real Estate Services",
      description: "Premium real estate consultation for high-net-worth individuals",
      status: "approved",
      submittedDate: "2024-01-15",
      approvedDate: "2024-01-16",
      price: 299,
      duration: "30 days",
      views: 1250,
      clicks: 89,
    },
    {
      id: "2",
      title: "Executive Coaching Services",
      description: "Professional coaching for C-level executives and entrepreneurs",
      status: "pending",
      submittedDate: "2024-01-20",
      price: 199,
      duration: "14 days",
    },
    {
      id: "3",
      title: "Investment Advisory",
      description: "Personalized investment strategies for affluent clients",
      status: "rejected",
      submittedDate: "2024-01-10",
      rejectedReason: "Content does not meet community guidelines",
      price: 399,
      duration: "60 days",
    },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "rejected":
        return <XCircle className="h-4 w-4 text-red-600" />
      case "pending":
      default:
        return <Clock className="h-4 w-4 text-yellow-600" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return <Badge className="bg-green-100 text-green-800 border-green-200">Approved</Badge>
      case "rejected":
        return <Badge className="bg-red-100 text-red-800 border-red-200">Rejected</Badge>
      case "pending":
      default:
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">Pending Review</Badge>
    }
  }

  if (!user || userAds.length === 0) {
    return (
      <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Megaphone className="h-5 w-5 text-blue-600" />
            Your Advertisements
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <Megaphone className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Ads Submitted</h3>
            <p className="text-gray-600 mb-4">You haven't submitted any advertisements yet.</p>
            <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
              Create Your First Ad
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Megaphone className="h-5 w-5 text-blue-600" />
          Your Advertisements ({userAds.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {userAds.map((ad) => (
            <Card key={ad.id} className="border border-gray-200">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">{ad.title}</h3>
                    <p className="text-sm text-gray-600 mb-2">{ad.description}</p>
                  </div>
                  <div className="ml-4">{getStatusBadge(ad.status)}</div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <DollarSign className="h-4 w-4" />
                    <span>${ad.price}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="h-4 w-4" />
                    <span>{ad.duration}</span>
                  </div>
                  {ad.views !== undefined && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Eye className="h-4 w-4" />
                      <span>{ad.views} views</span>
                    </div>
                  )}
                  {ad.clicks !== undefined && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="text-blue-600 font-medium">{ad.clicks} clicks</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    {getStatusIcon(ad.status)}
                    <span>
                      Submitted {new Date(ad.submittedDate).toLocaleDateString()}
                      {ad.approvedDate && ` • Approved ${new Date(ad.approvedDate).toLocaleDateString()}`}
                    </span>
                  </div>

                  {ad.status === "pending" && (
                    <div className="flex items-center gap-1 text-sm text-yellow-600">
                      <AlertCircle className="h-4 w-4" />
                      <span>Under Review</span>
                    </div>
                  )}
                </div>

                {ad.status === "rejected" && ad.rejectedReason && (
                  <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-start gap-2">
                      <XCircle className="h-4 w-4 text-red-600 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-red-800">Rejection Reason:</p>
                        <p className="text-sm text-red-700">{ad.rejectedReason}</p>
                      </div>
                    </div>
                  </div>
                )}

                {ad.status === "approved" && (
                  <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-sm font-medium text-green-800">Ad is Live!</span>
                      </div>
                      <Button size="sm" variant="outline" className="text-green-700 border-green-300 bg-transparent">
                        View Performance
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t">
          <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
            <Megaphone className="h-4 w-4 mr-2" />
            Create New Advertisement
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
