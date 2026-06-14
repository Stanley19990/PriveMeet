"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProtectedRoute } from "@/components/protected-route"
import { AuthService } from "@/lib/auth-service"
import { useEffect, useState } from "react"
import {
  Search,
  Filter,
  Eye,
  Ban,
  CheckCircle,
  AlertTriangle,
  MessageSquare,
  User,
  ImageIcon,
  ArrowLeft,
  Crown,
  Sparkles,
  Shield,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"

interface Report {
  id: string
  type: "profile" | "message" | "image" | "behavior"
  reportedUser: string
  reportedUserId?: string
  reportedBy: string
  reason: string
  description: string
  status: "pending" | "reviewed" | "resolved" | "dismissed"
  priority: "high" | "medium" | "low"
  timestamp: string
  evidence?: string
  moderatorNotes?: string
}

interface ProfileReview {
  id: string
  email: string
  name: string
  avatar?: string
  location: string
  profession: string
  membershipType: string
  isVerified: boolean
  verificationLevel: string
  moderationStatus: string
  riskScore: number
  joinedAt: string
  bio: string
  photos: string[]
  interests: string[]
  discoverable: boolean
  publicProfile: boolean
  verificationNotes?: string
  profileQualityScore: number
}

export default function ContentModerationPage() {
  const [reports, setReports] = useState<Report[]>([])
  const [profileReviews, setProfileReviews] = useState<ProfileReview[]>([])
  const [selectedReport, setSelectedReport] = useState<Report | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [filterType, setFilterType] = useState<string>("all")
  const [filterPriority, setFilterPriority] = useState<string>("all")
  const [moderationNote, setModerationNote] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const [moderationError, setModerationError] = useState("")

  const mapModerationReport = (report: any): Report => ({
    id: String(report.id),
    type: ["profile", "message", "image", "behavior"].includes(report.type) ? report.type : "profile",
    reportedUser: report.reportedUser || "Unknown user",
    reportedUserId: report.reportedUserId,
    reportedBy: report.reportedBy || "Anonymous report",
    reason: report.reason || "Report",
    description: report.description || "",
    status: ["pending", "reviewed", "resolved", "dismissed"].includes(report.status) ? report.status : "pending",
    priority: ["high", "medium", "low"].includes(report.priority) ? report.priority : "medium",
    timestamp: report.timestamp || new Date().toISOString(),
    evidence: report.evidence,
    moderatorNotes: report.moderatorNotes,
  })

  const mapProfileReview = (profile: any): ProfileReview => ({
    id: String(profile.id),
    email: profile.email || "",
    name: profile.name || "Unknown member",
    avatar: profile.avatar,
    location: profile.location || "",
    profession: profile.profession || "",
    membershipType: profile.membershipType || "free",
    isVerified: Boolean(profile.isVerified),
    verificationLevel: profile.verificationLevel || "none",
    moderationStatus: profile.moderationStatus || "pending_review",
    riskScore: Number(profile.riskScore || 0),
    joinedAt: profile.joinedAt || new Date().toISOString(),
    bio: profile.bio || "",
    photos: profile.photos || [],
    interests: profile.interests || [],
    discoverable: Boolean(profile.discoverable),
    publicProfile: profile.publicProfile !== false,
    verificationNotes: profile.verificationNotes,
    profileQualityScore: Number(profile.profileQualityScore || 0),
  })

  const getAccessToken = async () => {
    const { session } = await AuthService.getSession()
    return session?.access_token || ""
  }

  useEffect(() => {
    let mounted = true

    const loadReports = async () => {
      setIsLoading(true)
      setModerationError("")

      try {
        const token = await getAccessToken()
        if (!token) {
          throw new Error("Admin session not available")
        }

        const response = await fetch("/api/admin/moderation", {
          headers: { Authorization: `Bearer ${token}` },
        })

        if (!response.ok) {
          const payload = await response.json().catch(() => null)
          throw new Error(payload?.error || "Failed to load moderation queue")
        }

        const payload = await response.json()
        const liveReports: Report[] = Array.isArray(payload.reports) ? payload.reports.map(mapModerationReport) : []
        const liveProfileReviews: ProfileReview[] = Array.isArray(payload.profileReviews)
          ? payload.profileReviews.map(mapProfileReview)
          : []

        if (mounted) {
          setReports(liveReports)
          setProfileReviews(liveProfileReviews)
          setSelectedReport((current) =>
            current ? liveReports.find((report: Report) => report.id === current.id) || null : null,
          )
        }
      } catch (error) {
        if (mounted) {
          setModerationError(error instanceof Error ? error.message : "Failed to load moderation queue")
        }
      } finally {
        if (mounted) {
          setIsLoading(false)
        }
      }
    }

    loadReports()

    return () => {
      mounted = false
    }
  }, [])

  const filteredReports = reports.filter((report) => {
    const matchesSearch =
      report.reportedUser.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.reason.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.description.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = filterStatus === "all" || report.status === filterStatus
    const matchesType = filterType === "all" || report.type === filterType
    const matchesPriority = filterPriority === "all" || report.priority === filterPriority

    return matchesSearch && matchesStatus && matchesType && matchesPriority
  })

  const submitModerationUpdate = async (reportId: string, action: "resolve" | "dismiss" | "suspend") => {
    const nextStatus = action === "dismiss" ? "dismissed" : "resolved"
    const note = moderationNote

    setReports((prev) =>
      prev.map((report) =>
        report.id === reportId ? { ...report, status: nextStatus, moderatorNotes: note || report.moderatorNotes } : report,
      ),
    )
    setSelectedReport((prev) =>
      prev?.id === reportId ? { ...prev, status: nextStatus, moderatorNotes: note || prev.moderatorNotes } : prev,
    )
    setModerationNote("")

    try {
      const token = await getAccessToken()
      if (!token) {
        throw new Error("Admin session not available")
      }

      const response = await fetch("/api/admin/moderation", {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id: reportId, action, moderatorNotes: note }),
      })

      if (!response.ok) {
        const payload = await response.json().catch(() => null)
        throw new Error(payload?.error || "Moderation update failed")
      }
    } catch (error) {
      setModerationError(error instanceof Error ? error.message : "Moderation update failed")
    }
  }

  const handleResolveReport = (reportId: string, action: "resolved" | "dismissed") => {
    submitModerationUpdate(reportId, action === "resolved" ? "resolve" : "dismiss")
  }

  const handleSuspendUser = (reportId: string) => {
    submitModerationUpdate(reportId, "suspend")
  }

  const submitProfileReview = async (
    userId: string,
    action: "approve" | "reject" | "suspend" | "reactivate",
  ) => {
    const nextStatus = action === "approve" || action === "reactivate" ? "active" : action === "reject" ? "rejected" : "suspended"
    const nextDiscoverable = action === "approve" || action === "reactivate"
    const note = moderationNote

    setProfileReviews((prev) =>
      prev.map((profile) =>
        profile.id === userId
          ? {
              ...profile,
              moderationStatus: nextStatus,
              discoverable: nextDiscoverable,
              publicProfile: nextDiscoverable,
              isVerified: nextDiscoverable,
              riskScore: action === "suspend" ? 100 : action === "reject" ? 80 : 0,
              verificationNotes: note || profile.verificationNotes,
            }
          : profile,
      ),
    )
    setModerationNote("")

    try {
      const token = await getAccessToken()
      if (!token) throw new Error("Admin session not available")

      const response = await fetch("/api/admin/moderation", {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userId, action, moderatorNotes: note }),
      })

      if (!response.ok) {
        const payload = await response.json().catch(() => null)
        throw new Error(payload?.error || "Profile review update failed")
      }
    } catch (error) {
      setModerationError(error instanceof Error ? error.message : "Profile review update failed")
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-orange-100 text-orange-800"
      case "reviewed":
        return "bg-blue-100 text-blue-800"
      case "resolved":
        return "bg-green-100 text-green-800"
      case "dismissed":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "profile":
        return <User className="h-4 w-4" />
      case "message":
        return <MessageSquare className="h-4 w-4" />
      case "image":
        return <ImageIcon className="h-4 w-4" />
      case "behavior":
        return <AlertTriangle className="h-4 w-4" />
      default:
        return <AlertTriangle className="h-4 w-4" />
    }
  }

  const pendingCount = reports.filter((r) => r.status === "pending").length
  const highPriorityCount = reports.filter((r) => r.priority === "high" && r.status === "pending").length

  return (
    <ProtectedRoute requireAdmin>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <Navigation />

        <div className="container mx-auto px-4 py-8">
          {/* Enhanced Header with Branding */}
          <div className="mb-8 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-600/10 via-red-600/10 to-pink-600/10 rounded-3xl blur-3xl"></div>
            <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-xl">
              <div className="flex items-center gap-4 mb-4">
                <Link href="/admin">
                  <Button variant="outline" size="sm" className="bg-white/50 backdrop-blur-sm">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Dashboard
                  </Button>
                </Link>
                <div className="w-16 h-16 bg-gradient-to-br from-orange-600 to-red-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <AlertTriangle className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 via-orange-600 to-red-600 bg-clip-text text-transparent mb-2">
                    Content Moderation
                  </h1>
                  <p className="text-gray-600 flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-orange-500" />
                    Review and moderate reported content on PrivMeet Elite
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2 px-3 py-1 bg-orange-100 rounded-full">
                  <Crown className="h-4 w-4 text-orange-600" />
                  <span className="text-orange-700 font-medium">Elite Moderation</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 bg-red-100 rounded-full">
                  <AlertTriangle className="h-4 w-4 text-red-600" />
                  <span className="text-red-700 font-medium">{pendingCount} Pending</span>
                </div>
                {highPriorityCount > 0 && (
                  <div className="flex items-center gap-2 px-3 py-1 bg-red-200 rounded-full">
                    <AlertTriangle className="h-4 w-4 text-red-700" />
                    <span className="text-red-800 font-medium">{highPriorityCount} High Priority</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {moderationError && (
            <div className="mb-6 rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
              {moderationError}
            </div>
          )}

          <Tabs defaultValue="reports" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 bg-white/80 backdrop-blur-sm shadow-lg rounded-xl p-2">
              <TabsTrigger
                value="reports"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-red-500 data-[state=active]:text-white"
              >
                Reports Queue
              </TabsTrigger>
              <TabsTrigger
                value="profiles"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:to-teal-500 data-[state=active]:text-white"
              >
                Profile Review
              </TabsTrigger>
              <TabsTrigger
                value="analytics"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-indigo-500 data-[state=active]:text-white"
              >
                Moderation Analytics
              </TabsTrigger>
              <TabsTrigger
                value="settings"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-violet-500 data-[state=active]:text-white"
              >
                Auto-Moderation
              </TabsTrigger>
            </TabsList>

            <TabsContent value="reports" className="space-y-6">
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Reports List */}
                <div className="lg:col-span-1">
                  <Card className="border-0 shadow-lg bg-gradient-to-br from-white/90 to-orange-50/50 backdrop-blur-sm">
                    <CardHeader className="pb-4">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="relative flex-1">
                          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                          <Input
                            placeholder="Search reports..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 bg-white/50 backdrop-blur-sm"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2">
                        <Select value={filterStatus} onValueChange={setFilterStatus}>
                          <SelectTrigger className="bg-white/50 backdrop-blur-sm">
                            <SelectValue placeholder="Status" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Status</SelectItem>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="reviewed">Reviewed</SelectItem>
                            <SelectItem value="resolved">Resolved</SelectItem>
                            <SelectItem value="dismissed">Dismissed</SelectItem>
                          </SelectContent>
                        </Select>

                        <Select value={filterType} onValueChange={setFilterType}>
                          <SelectTrigger className="bg-white/50 backdrop-blur-sm">
                            <SelectValue placeholder="Type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Types</SelectItem>
                            <SelectItem value="profile">Profile</SelectItem>
                            <SelectItem value="message">Message</SelectItem>
                            <SelectItem value="image">Image</SelectItem>
                            <SelectItem value="behavior">Behavior</SelectItem>
                          </SelectContent>
                        </Select>

                        <Select value={filterPriority} onValueChange={setFilterPriority}>
                          <SelectTrigger className="bg-white/50 backdrop-blur-sm">
                            <SelectValue placeholder="Priority" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Priority</SelectItem>
                            <SelectItem value="high">High</SelectItem>
                            <SelectItem value="medium">Medium</SelectItem>
                            <SelectItem value="low">Low</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </CardHeader>

                    <CardContent className="p-0">
                      <div className="max-h-96 overflow-y-auto">
                        {isLoading && <div className="p-4 text-sm text-gray-500">Loading moderation queue...</div>}
                        {!isLoading && filteredReports.length === 0 && (
                          <div className="p-4 text-sm text-gray-500">No reports match this view.</div>
                        )}
                        {!isLoading && filteredReports.map((report) => (
                          <div
                            key={report.id}
                            className={`p-4 border-b cursor-pointer hover:bg-gradient-to-r hover:from-orange-50 hover:to-red-50 transition-all duration-200 ${
                              selectedReport?.id === report.id
                                ? "bg-gradient-to-r from-orange-50 to-red-50 border-l-4 border-l-orange-600"
                                : ""
                            }`}
                            onClick={() => setSelectedReport(report)}
                          >
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex items-center gap-2">
                                {getTypeIcon(report.type)}
                                <span className="font-medium text-sm capitalize">{report.type}</span>
                                {report.status === "pending" && (
                                  <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                                )}
                              </div>
                              <div className="flex gap-1">
                                <Badge className={getPriorityColor(report.priority)}>{report.priority}</Badge>
                                <Badge className={getStatusColor(report.status)}>{report.status}</Badge>
                              </div>
                            </div>

                            <h3 className="font-semibold text-sm mb-1">{report.reason}</h3>
                            <p className="text-xs text-gray-600 mb-1">User: {report.reportedUser}</p>
                            <p className="text-xs text-gray-600 mb-2">By: {report.reportedBy}</p>
                            <p className="text-xs text-gray-500">{new Date(report.timestamp).toLocaleDateString()}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Report Detail */}
                <div className="lg:col-span-2">
                  {selectedReport ? (
                    <Card className="border-0 shadow-lg bg-gradient-to-br from-white/90 to-red-50/50 backdrop-blur-sm">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="flex items-center gap-3 mb-2">
                              {getTypeIcon(selectedReport.type)}
                              {selectedReport.reason}
                            </CardTitle>
                            <div className="flex items-center gap-4 text-sm text-gray-600">
                              <span>
                                Reported User: <strong>{selectedReport.reportedUser}</strong>
                              </span>
                              <span>
                                Reported By: <strong>{selectedReport.reportedBy}</strong>
                              </span>
                            </div>
                            <div className="flex items-center gap-2 mt-2">
                              <Badge className={getPriorityColor(selectedReport.priority)}>
                                {selectedReport.priority} priority
                              </Badge>
                              <Badge className={getStatusColor(selectedReport.status)}>{selectedReport.status}</Badge>
                            </div>
                          </div>
                        </div>
                      </CardHeader>

                      <CardContent>
                        <div className="bg-gradient-to-r from-gray-50 to-orange-50 p-4 rounded-lg mb-6 border border-orange-100">
                          <h4 className="font-semibold mb-2">Report Description</h4>
                          <p className="whitespace-pre-wrap">{selectedReport.description}</p>
                          {selectedReport.evidence && (
                            <div className="mt-3 p-3 bg-white/50 rounded border">
                              <h5 className="font-medium text-sm mb-1">Evidence:</h5>
                              <p className="text-sm text-gray-600">{selectedReport.evidence}</p>
                            </div>
                          )}
                        </div>

                        {selectedReport.status === "pending" && (
                          <div className="space-y-4">
                            <div className="bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 p-4 rounded-lg">
                              <h4 className="font-semibold text-red-800 mb-3">Moderation Actions</h4>
                              <div className="flex flex-wrap gap-2 mb-4">
                                <Button
                                  size="sm"
                                  className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700"
                                  onClick={() => handleSuspendUser(selectedReport.id)}
                                >
                                  <Ban className="h-4 w-4 mr-1" />
                                  Suspend User
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleResolveReport(selectedReport.id, "resolved")}
                                >
                                  <CheckCircle className="h-4 w-4 mr-1" />
                                  Mark Resolved
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleResolveReport(selectedReport.id, "dismissed")}
                                >
                                  Dismiss Report
                                </Button>
                                {selectedReport.reportedUserId && (
                                  <Link href={`/profile/${selectedReport.reportedUserId}`}>
                                    <Button size="sm" variant="outline">
                                      <Eye className="h-4 w-4 mr-1" />
                                      View Profile
                                    </Button>
                                  </Link>
                                )}
                              </div>
                            </div>

                            <div className="space-y-4">
                              <h4 className="font-semibold">Moderation Notes</h4>
                              <Textarea
                                placeholder="Add notes about your moderation decision..."
                                value={moderationNote}
                                onChange={(e) => setModerationNote(e.target.value)}
                                rows={3}
                                className="bg-white/50 backdrop-blur-sm"
                              />
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ) : (
                    <Card className="border-0 shadow-lg bg-gradient-to-br from-white/90 to-orange-50/50 backdrop-blur-sm">
                      <CardContent className="p-12 text-center">
                        <AlertTriangle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-gray-600 mb-2">Select a report to review</h3>
                        <p className="text-gray-500">Choose a report from the list to view details and take action</p>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="profiles" className="space-y-6">
              <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-emerald-600" />
                    Profile Approval Queue
                  </CardTitle>
                  <p className="text-sm text-gray-600">
                    Approve authentic profiles into discovery or keep risky accounts hidden from members.
                  </p>
                </CardHeader>
                <CardContent>
                  {isLoading && <div className="py-6 text-sm text-gray-500">Loading profile review queue...</div>}
                  {!isLoading && profileReviews.length === 0 && (
                    <div className="rounded-lg border border-dashed border-emerald-200 bg-emerald-50/50 p-8 text-center text-gray-600">
                      No profiles are waiting in the review queue.
                    </div>
                  )}
                  <div className="grid lg:grid-cols-2 gap-6">
                    {!isLoading && profileReviews.map((profile) => (
                      <Card key={profile.id} className="border border-emerald-100 shadow-sm">
                        <CardContent className="p-5">
                          <div className="flex gap-4">
                            <div className="h-24 w-24 overflow-hidden rounded-lg bg-gray-100">
                              <img
                                src={profile.photos[0] || profile.avatar || "/placeholder.svg"}
                                alt={profile.name}
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <h3 className="font-bold text-gray-900">{profile.name}</h3>
                                <Badge className={getStatusColor(profile.moderationStatus)}>
                                  {profile.moderationStatus.replace("_", " ")}
                                </Badge>
                                <Badge className={profile.riskScore >= 80 ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"}>
                                  Risk {profile.riskScore}
                                </Badge>
                              </div>
                              <p className="text-sm text-gray-600">{profile.email}</p>
                              <p className="text-sm text-gray-600">{profile.profession || "Profession not set"}</p>
                              <p className="text-sm text-gray-600">{profile.location || "Location not set"}</p>
                              <p className="mt-2 line-clamp-2 text-sm text-gray-700">{profile.bio || "No bio yet."}</p>
                            </div>
                          </div>

                          <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
                            <div className="rounded-md bg-gray-50 p-3">
                              <p className="text-xs text-gray-500">Photos</p>
                              <p className="font-semibold">{profile.photos.length}</p>
                            </div>
                            <div className="rounded-md bg-gray-50 p-3">
                              <p className="text-xs text-gray-500">Quality</p>
                              <p className="font-semibold">{profile.profileQualityScore}</p>
                            </div>
                            <div className="rounded-md bg-gray-50 p-3">
                              <p className="text-xs text-gray-500">Visible</p>
                              <p className="font-semibold">{profile.discoverable ? "Yes" : "No"}</p>
                            </div>
                          </div>

                          {profile.interests.length > 0 && (
                            <div className="mt-4 flex flex-wrap gap-2">
                              {profile.interests.slice(0, 6).map((interest) => (
                                <Badge key={interest} variant="secondary">
                                  {interest}
                                </Badge>
                              ))}
                            </div>
                          )}

                          <Textarea
                            placeholder="Optional admin notes for this profile..."
                            value={moderationNote}
                            onChange={(event) => setModerationNote(event.target.value)}
                            rows={2}
                            className="mt-4"
                          />

                          <div className="mt-4 flex flex-wrap gap-2">
                            <Button
                              size="sm"
                              className="bg-emerald-600 hover:bg-emerald-700"
                              onClick={() => submitProfileReview(profile.id, "approve")}
                            >
                              <CheckCircle className="h-4 w-4 mr-1" />
                              Approve
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => submitProfileReview(profile.id, "reject")}>
                              Reject
                            </Button>
                            <Button
                              size="sm"
                              className="bg-red-600 hover:bg-red-700"
                              onClick={() => submitProfileReview(profile.id, "suspend")}
                            >
                              <Ban className="h-4 w-4 mr-1" />
                              Suspend
                            </Button>
                            {profile.moderationStatus !== "active" && (
                              <Button size="sm" variant="outline" onClick={() => submitProfileReview(profile.id, "reactivate")}>
                                Reactivate
                              </Button>
                            )}
                            <Link href={`/profile/${profile.id}`}>
                              <Button size="sm" variant="outline">
                                <Eye className="h-4 w-4 mr-1" />
                                View
                              </Button>
                            </Link>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="analytics" className="space-y-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="border-0 shadow-lg bg-gradient-to-br from-white/90 to-blue-50/50 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Total Reports</p>
                        <p className="text-3xl font-bold text-blue-600">{reports.length}</p>
                      </div>
                      <AlertTriangle className="h-8 w-8 text-blue-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg bg-gradient-to-br from-white/90 to-orange-50/50 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Pending Review</p>
                        <p className="text-3xl font-bold text-orange-600">{pendingCount}</p>
                      </div>
                      <Filter className="h-8 w-8 text-orange-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg bg-gradient-to-br from-white/90 to-green-50/50 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Resolved</p>
                        <p className="text-3xl font-bold text-green-600">
                          {reports.filter((r) => r.status === "resolved").length}
                        </p>
                      </div>
                      <CheckCircle className="h-8 w-8 text-green-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg bg-gradient-to-br from-white/90 to-red-50/50 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">High Priority</p>
                        <p className="text-3xl font-bold text-red-600">{highPriorityCount}</p>
                      </div>
                      <AlertTriangle className="h-8 w-8 text-red-600" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-0 shadow-lg bg-gradient-to-br from-white/90 to-slate-50/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Report Categories</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {["behavior", "profile", "message", "image"].map((type) => {
                      const count = reports.filter((r) => r.type === type).length
                      const percentage = reports.length > 0 ? (count / reports.length) * 100 : 0
                      return (
                        <div key={type} className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {getTypeIcon(type)}
                            <span className="capitalize font-medium">{type}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-32 bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full"
                                style={{ width: `${percentage}%` }}
                              ></div>
                            </div>
                            <span className="text-sm font-medium w-8">{count}</span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="space-y-6">
              <Card className="border-0 shadow-lg bg-gradient-to-br from-white/90 to-purple-50/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Auto-Moderation Settings</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="p-4 bg-white/50 rounded-lg backdrop-blur-sm">
                      <h4 className="font-semibold mb-2">Content Filtering</h4>
                      <p className="text-sm text-gray-600 mb-4">
                        Automatically detect and filter inappropriate content
                      </p>
                      <div className="space-y-2">
                        <label className="flex items-center gap-2">
                          <input type="checkbox" defaultChecked className="rounded" />
                          <span>Profanity filter</span>
                        </label>
                        <label className="flex items-center gap-2">
                          <input type="checkbox" defaultChecked className="rounded" />
                          <span>Spam detection</span>
                        </label>
                        <label className="flex items-center gap-2">
                          <input type="checkbox" className="rounded" />
                          <span>Image content analysis</span>
                        </label>
                      </div>
                    </div>

                    <div className="p-4 bg-white/50 rounded-lg backdrop-blur-sm">
                      <h4 className="font-semibold mb-2">Auto-Actions</h4>
                      <p className="text-sm text-gray-600 mb-4">Automatic actions for detected violations</p>
                      <div className="space-y-2">
                        <label className="flex items-center gap-2">
                          <input type="checkbox" className="rounded" />
                          <span>Auto-suspend after 3 reports</span>
                        </label>
                        <label className="flex items-center gap-2">
                          <input type="checkbox" defaultChecked className="rounded" />
                          <span>Auto-hide inappropriate content</span>
                        </label>
                        <label className="flex items-center gap-2">
                          <input type="checkbox" defaultChecked className="rounded" />
                          <span>Send warning messages</span>
                        </label>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <Footer />
      </div>
    </ProtectedRoute>
  )
}
