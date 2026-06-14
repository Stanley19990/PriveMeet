"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import { supabase } from "@/lib/supabase"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProtectedRoute } from "@/components/protected-route"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Camera, Save, Upload, CheckCircle, AlertCircle, Loader2, Plus, Trash2 } from "lucide-react"

const toText = (value?: string[]) => (value || []).join(", ")
const toList = (value: string) =>
  value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)
const isRealPhotoUrl = (url?: string) => Boolean(url && !url.includes("/placeholder.svg"))
const storagePathFromPublicUrl = (url: string) => {
  const marker = "/storage/v1/object/public/profile-photos/"
  const index = url.indexOf(marker)
  return index >= 0 ? decodeURIComponent(url.slice(index + marker.length)) : null
}

export default function EditProfilePage() {
  const { user, updateProfile } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)
  const [uploadedPhotos, setUploadedPhotos] = useState<string[]>(
    user?.photos?.filter(isRealPhotoUrl) || (isRealPhotoUrl(user?.avatar) ? [user?.avatar as string] : []),
  )
  const [pendingPhotoFiles, setPendingPhotoFiles] = useState<File[]>([])
  const [pendingPhotoPreviews, setPendingPhotoPreviews] = useState<string[]>([])
  const [removedPhotoUrls, setRemovedPhotoUrls] = useState<string[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [formData, setFormData] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    email: user?.email || "",
    location: user?.location || "",
    profession: user?.profession || "",
    education: user?.education || "",
    bio: user?.bio || "",
    interests: toText(user?.interests),
    lifestyle: toText(user?.lifestyle),
    relationshipGoals: toText(user?.relationshipGoals),
    favoriteExperiences: toText(user?.favoriteExperiences),
    languages: toText(user?.languages),
    height: user?.profileDetails?.height || "",
    bodyType: user?.profileDetails?.bodyType || "",
    smoking: user?.profileDetails?.smoking || "",
    drinking: user?.profileDetails?.drinking || "",
    children: user?.profileDetails?.children || "",
    travelFrequency: user?.profileDetails?.travelFrequency || "",
    idealFirstDate: user?.profileDetails?.idealFirstDate || "",
    seekingAgeMin: user?.profileDetails?.seekingAgeMin || "",
    seekingAgeMax: user?.profileDetails?.seekingAgeMax || "",
    seekingLocation: user?.profileDetails?.seekingLocation || "",
    faqQuestion1: user?.profileFaqs?.[0]?.question || "",
    faqAnswer1: user?.profileFaqs?.[0]?.answer || "",
    faqQuestion2: user?.profileFaqs?.[1]?.question || "",
    faqAnswer2: user?.profileFaqs?.[1]?.answer || "",
  })

  useEffect(() => {
    if (!user) return

    setUploadedPhotos(user.photos?.filter(isRealPhotoUrl) || (isRealPhotoUrl(user.avatar) ? [user.avatar as string] : []))
    setPendingPhotoFiles([])
    setPendingPhotoPreviews((previews) => {
      previews.forEach((preview) => URL.revokeObjectURL(preview))
      return []
    })
    setRemovedPhotoUrls([])
    setFormData({
      firstName: user.firstName || "",
      lastName: user.lastName || "",
      email: user.email || "",
      location: user.location || "",
      profession: user.profession || "",
      education: user.education || "",
      bio: user.bio || "",
      interests: toText(user.interests),
      lifestyle: toText(user.lifestyle),
      relationshipGoals: toText(user.relationshipGoals),
      favoriteExperiences: toText(user.favoriteExperiences),
      languages: toText(user.languages),
      height: user.profileDetails?.height || "",
      bodyType: user.profileDetails?.bodyType || "",
      smoking: user.profileDetails?.smoking || "",
      drinking: user.profileDetails?.drinking || "",
      children: user.profileDetails?.children || "",
      travelFrequency: user.profileDetails?.travelFrequency || "",
      idealFirstDate: user.profileDetails?.idealFirstDate || "",
      seekingAgeMin: user.profileDetails?.seekingAgeMin || "",
      seekingAgeMax: user.profileDetails?.seekingAgeMax || "",
      seekingLocation: user.profileDetails?.seekingLocation || "",
      faqQuestion1: user.profileFaqs?.[0]?.question || "",
      faqAnswer1: user.profileFaqs?.[0]?.answer || "",
      faqQuestion2: user.profileFaqs?.[1]?.question || "",
      faqAnswer2: user.profileFaqs?.[1]?.answer || "",
    })
  }, [user])

  useEffect(() => {
    return () => {
      pendingPhotoPreviews.forEach((preview) => URL.revokeObjectURL(preview))
    }
  }, [pendingPhotoPreviews])

  const handleSave = async () => {
    if (!user) return

    setIsSaving(true)
    setMessage(null)

    const uploadedUrls: string[] = []

    if (pendingPhotoFiles.length > 0) {
      if (!supabase) {
        setMessage({ type: "error", text: "Photo upload is unavailable. Please try again after signing in." })
        setIsSaving(false)
        return
      }

      for (const [index, file] of pendingPhotoFiles.entries()) {
        if (!file.type.startsWith("image/")) {
          setMessage({ type: "error", text: "Only image files can be uploaded." })
          setIsSaving(false)
          return
        }
        if (file.size > 5 * 1024 * 1024) {
          setMessage({ type: "error", text: "Each photo must be 5MB or smaller." })
          setIsSaving(false)
          return
        }

        const extension = file.name.split(".").pop()?.toLowerCase() || "jpg"
        const path = `${user.id}/profile-${Date.now()}-${index}.${extension}`
        const { error: uploadError } = await supabase.storage.from("profile-photos").upload(path, file, {
          contentType: file.type,
          upsert: false,
        })

        if (uploadError) {
          setMessage({ type: "error", text: uploadError.message || "Could not upload profile photo." })
          setIsSaving(false)
          return
        }

        const { data } = supabase.storage.from("profile-photos").getPublicUrl(path)
        uploadedUrls.push(data.publicUrl)
      }
    }

    if (removedPhotoUrls.length > 0 && supabase) {
      const storagePaths = removedPhotoUrls.map(storagePathFromPublicUrl).filter(Boolean) as string[]
      if (storagePaths.length > 0) {
        await supabase.storage.from("profile-photos").remove(storagePaths).catch(() => null)
      }
    }

    const finalPhotos = [...uploadedPhotos, ...uploadedUrls].slice(0, 8)

    const result = await updateProfile({
      firstName: formData.firstName,
      lastName: formData.lastName,
      location: formData.location,
      profession: formData.profession,
      education: formData.education,
      bio: formData.bio,
      interests: toList(formData.interests),
      lifestyle: toList(formData.lifestyle),
      relationshipGoals: toList(formData.relationshipGoals),
      favoriteExperiences: toList(formData.favoriteExperiences),
      languages: toList(formData.languages),
      profileDetails: {
        ...(user.profileDetails || {}),
        height: formData.height,
        bodyType: formData.bodyType,
        smoking: formData.smoking,
        drinking: formData.drinking,
        children: formData.children,
        travelFrequency: formData.travelFrequency,
        idealFirstDate: formData.idealFirstDate,
        seekingAgeMin: formData.seekingAgeMin ? Number(formData.seekingAgeMin) : undefined,
        seekingAgeMax: formData.seekingAgeMax ? Number(formData.seekingAgeMax) : undefined,
        seekingLocation: formData.seekingLocation,
      },
      profileFaqs: [
        { question: formData.faqQuestion1, answer: formData.faqAnswer1 },
        { question: formData.faqQuestion2, answer: formData.faqAnswer2 },
      ].filter((item) => item.question.trim() || item.answer.trim()),
      avatar: finalPhotos[0] || "",
      photos: finalPhotos,
    })

    if (result.success) {
      setMessage({ type: "success", text: "Profile updated successfully!" })
      setUploadedPhotos(finalPhotos)
      setPendingPhotoPreviews((previews) => {
        previews.forEach((preview) => URL.revokeObjectURL(preview))
        return []
      })
      setPendingPhotoFiles([])
      setRemovedPhotoUrls([])
      setIsEditing(false)
    } else {
      setMessage({ type: "error", text: result.error || "Failed to update profile" })
    }

    setIsSaving(false)
  }

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (!files) return

    const selectedFiles = Array.from(files)
    const availableSlots = 8 - uploadedPhotos.length - pendingPhotoFiles.length

    if (availableSlots <= 0) {
      setMessage({ type: "error", text: "Maximum 8 photos allowed" })
      return
    }

    const validFiles = selectedFiles
      .filter((file) => file.type.startsWith("image/") && file.size <= 5 * 1024 * 1024)
      .slice(0, availableSlots)

    if (validFiles.length !== selectedFiles.length) {
      setMessage({ type: "error", text: "Some photos were skipped. Use image files up to 5MB each." })
    }

    setPendingPhotoFiles((prev) => [...prev, ...validFiles])
    setPendingPhotoPreviews((prev) => [...prev, ...validFiles.map((file) => URL.createObjectURL(file))])

    // Clear the input
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const removePhoto = (index: number) => {
    if (index < uploadedPhotos.length) {
      const removedUrl = uploadedPhotos[index]
      setUploadedPhotos((prev) => prev.filter((_, i) => i !== index))
      setRemovedPhotoUrls((prev) => (removedUrl ? [...prev, removedUrl] : prev))
      return
    }

    const pendingIndex = index - uploadedPhotos.length
    setPendingPhotoFiles((prev) => prev.filter((_, i) => i !== pendingIndex))
    setPendingPhotoPreviews((prev) => {
      const removedPreview = prev[pendingIndex]
      if (removedPreview) URL.revokeObjectURL(removedPreview)
      return prev.filter((_, i) => i !== pendingIndex)
    })
  }

  const movePhoto = (fromIndex: number, toIndex: number) => {
    if (fromIndex >= uploadedPhotos.length || toIndex >= uploadedPhotos.length) return

    const newPhotos = [...uploadedPhotos]
    const [movedPhoto] = newPhotos.splice(fromIndex, 1)
    newPhotos.splice(toIndex, 0, movedPhoto)
    setUploadedPhotos(newPhotos)
  }

  if (!user) return null
  const displayPhotos = [...uploadedPhotos, ...pendingPhotoPreviews]
  const visiblePhotos = displayPhotos.length ? displayPhotos : ["/placeholder.svg?height=400&width=300"]

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-pink-50">
        <Navigation />

        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent mb-2">
                Edit Profile
              </h1>
              <p className="text-gray-600">Update your profile information and photos</p>
            </div>

            {message && (
              <Alert
                className={`mb-6 ${
                  message.type === "success" ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"
                }`}
              >
                {message.type === "success" ? (
                  <CheckCircle className="h-4 w-4 text-green-600" />
                ) : (
                  <AlertCircle className="h-4 w-4 text-red-600" />
                )}
                <AlertDescription className={message.type === "success" ? "text-green-800" : "text-red-800"}>
                  {message.text}
                </AlertDescription>
              </Alert>
            )}

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Photo Management */}
              <div className="lg:col-span-1">
                <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Camera className="h-5 w-5" />
                      Profile Photos
                    </CardTitle>
                    <p className="text-sm text-gray-600">
                      Upload up to 8 photos. First photo will be your main profile picture.
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Photo Grid */}
                    <div className="grid grid-cols-2 gap-3">
                      {visiblePhotos.map((photo, index) => (
                        <div key={index} className="relative group">
                          <div className="aspect-square bg-gradient-to-br from-rose-100 to-purple-100 rounded-lg overflow-hidden border-2 border-gray-200">
                            <img
                              src={photo || "/placeholder.svg"}
                              alt={`Profile photo ${index + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </div>

                          {/* Photo Controls */}
                          {displayPhotos.length > 0 && (
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center gap-2">
                            {index > 0 && (
                              <Button
                                size="sm"
                                variant="secondary"
                                onClick={() => movePhoto(index, index - 1)}
                                className="h-8 w-8 p-0"
                              >
                                ←
                              </Button>
                            )}
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => removePhoto(index)}
                              className="h-8 w-8 p-0"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                            {index < uploadedPhotos.length - 1 && (
                              <Button
                                size="sm"
                                variant="secondary"
                                onClick={() => movePhoto(index, index + 1)}
                                className="h-8 w-8 p-0"
                              >
                                →
                              </Button>
                            )}
                          </div>
                          )}

                          {/* Main Photo Badge */}
                          {index === 0 && displayPhotos.length > 0 && (
                            <div className="absolute top-2 left-2">
                              <span className="bg-rose-600 text-white text-xs px-2 py-1 rounded-full font-medium">
                                Main
                              </span>
                            </div>
                          )}
                        </div>
                      ))}

                      {/* Add Photo Button */}
                      {displayPhotos.length < 8 && (
                        <button
                          onClick={() => fileInputRef.current?.click()}
                          className="aspect-square bg-gradient-to-br from-rose-100 to-purple-100 rounded-lg border-2 border-dashed border-rose-300 flex flex-col items-center justify-center hover:bg-rose-50 transition-colors group"
                        >
                          <Plus className="h-8 w-8 text-rose-400 group-hover:text-rose-600 mb-2" />
                          <span className="text-xs text-rose-600 font-medium">Add Photo</span>
                        </button>
                      )}
                    </div>

                    {/* Upload Button */}
                    <Button
                      onClick={() => fileInputRef.current?.click()}
                      variant="outline"
                      className="w-full"
                      disabled={displayPhotos.length >= 8}
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      {displayPhotos.length >= 8 ? "Maximum Photos Reached" : "Upload Photos"}
                    </Button>

                    {/* Hidden File Input */}
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      multiple
                      className="hidden"
                      onChange={handlePhotoUpload}
                    />

                    <p className="text-xs text-gray-500">Supported formats: JPG, PNG, GIF. Max size: 5MB per photo.</p>
                  </CardContent>
                </Card>
              </div>

              {/* Profile Information */}
              <div className="lg:col-span-2">
                <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-lg">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="text-2xl font-bold text-gray-800">Profile Information</CardTitle>
                    <Button
                      onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
                      disabled={isSaving}
                      className={isEditing ? "bg-green-600 hover:bg-green-700" : "bg-rose-600 hover:bg-rose-700"}
                    >
                      {isSaving ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Saving...
                        </>
                      ) : isEditing ? (
                        <>
                          <Save className="h-4 w-4 mr-2" />
                          Save Changes
                        </>
                      ) : (
                        "Edit Profile"
                      )}
                    </Button>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input
                          id="firstName"
                          value={formData.firstName}
                          onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                          disabled={!isEditing}
                          className="h-12"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input
                          id="lastName"
                          value={formData.lastName}
                          onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                          disabled={!isEditing}
                          className="h-12"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        disabled={!isEditing}
                        className="h-12"
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="location">Location</Label>
                        <Input
                          id="location"
                          value={formData.location}
                          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                          disabled={!isEditing}
                          className="h-12"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="profession">Profession</Label>
                        <Input
                          id="profession"
                          value={formData.profession}
                          onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
                          disabled={!isEditing}
                          className="h-12"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="education">Education</Label>
                        <Input
                          id="education"
                          value={formData.education}
                          onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                          disabled={!isEditing}
                          className="h-12"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="languages">Languages</Label>
                        <Input
                          id="languages"
                          value={formData.languages}
                          onChange={(e) => setFormData({ ...formData, languages: e.target.value })}
                          disabled={!isEditing}
                          className="h-12"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="bio">Bio</Label>
                      <Textarea
                        id="bio"
                        placeholder="Tell us about yourself..."
                        value={formData.bio}
                        onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                        disabled={!isEditing}
                        className="min-h-[120px]"
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="interests">Interests</Label>
                        <Textarea
                          id="interests"
                          value={formData.interests}
                          onChange={(e) => setFormData({ ...formData, interests: e.target.value })}
                          disabled={!isEditing}
                          className="min-h-[90px]"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lifestyle">Lifestyle</Label>
                        <Textarea
                          id="lifestyle"
                          value={formData.lifestyle}
                          onChange={(e) => setFormData({ ...formData, lifestyle: e.target.value })}
                          disabled={!isEditing}
                          className="min-h-[90px]"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="relationshipGoals">Relationship Goals</Label>
                        <Textarea
                          id="relationshipGoals"
                          value={formData.relationshipGoals}
                          onChange={(e) => setFormData({ ...formData, relationshipGoals: e.target.value })}
                          disabled={!isEditing}
                          className="min-h-[90px]"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="favoriteExperiences">Favorite Experiences</Label>
                        <Textarea
                          id="favoriteExperiences"
                          value={formData.favoriteExperiences}
                          onChange={(e) => setFormData({ ...formData, favoriteExperiences: e.target.value })}
                          disabled={!isEditing}
                          className="min-h-[90px]"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                      {[
                        ["height", "Height"],
                        ["bodyType", "Body Type"],
                        ["smoking", "Smoking"],
                        ["drinking", "Drinking"],
                        ["children", "Children"],
                        ["travelFrequency", "Travel"],
                      ].map(([key, label]) => (
                        <div key={key} className="space-y-2">
                          <Label htmlFor={key}>{label}</Label>
                          <Input
                            id={key}
                            value={formData[key as keyof typeof formData]}
                            onChange={(e) => setFormData({ ...formData, [key]: e.target.value })}
                            disabled={!isEditing}
                            className="h-12"
                          />
                        </div>
                      ))}
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="seekingAgeMin">Seeking Age Min</Label>
                        <Input
                          id="seekingAgeMin"
                          type="number"
                          min={18}
                          max={99}
                          value={formData.seekingAgeMin}
                          onChange={(e) => setFormData({ ...formData, seekingAgeMin: e.target.value })}
                          disabled={!isEditing}
                          className="h-12"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="seekingAgeMax">Seeking Age Max</Label>
                        <Input
                          id="seekingAgeMax"
                          type="number"
                          min={18}
                          max={99}
                          value={formData.seekingAgeMax}
                          onChange={(e) => setFormData({ ...formData, seekingAgeMax: e.target.value })}
                          disabled={!isEditing}
                          className="h-12"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="seekingLocation">Seeking Location</Label>
                        <Input
                          id="seekingLocation"
                          value={formData.seekingLocation}
                          onChange={(e) => setFormData({ ...formData, seekingLocation: e.target.value })}
                          disabled={!isEditing}
                          className="h-12"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="idealFirstDate">Ideal First Date</Label>
                      <Textarea
                        id="idealFirstDate"
                        value={formData.idealFirstDate}
                        onChange={(e) => setFormData({ ...formData, idealFirstDate: e.target.value })}
                        disabled={!isEditing}
                        className="min-h-[90px]"
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="faqQuestion1">Profile Question 1</Label>
                        <Input
                          id="faqQuestion1"
                          value={formData.faqQuestion1}
                          onChange={(e) => setFormData({ ...formData, faqQuestion1: e.target.value })}
                          disabled={!isEditing}
                          className="h-12"
                        />
                        <Textarea
                          value={formData.faqAnswer1}
                          onChange={(e) => setFormData({ ...formData, faqAnswer1: e.target.value })}
                          disabled={!isEditing}
                          className="min-h-[90px]"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="faqQuestion2">Profile Question 2</Label>
                        <Input
                          id="faqQuestion2"
                          value={formData.faqQuestion2}
                          onChange={(e) => setFormData({ ...formData, faqQuestion2: e.target.value })}
                          disabled={!isEditing}
                          className="h-12"
                        />
                        <Textarea
                          value={formData.faqAnswer2}
                          onChange={(e) => setFormData({ ...formData, faqAnswer2: e.target.value })}
                          disabled={!isEditing}
                          className="min-h-[90px]"
                        />
                      </div>
                    </div>

                    {isEditing && (
                      <div className="flex gap-3 pt-4 border-t">
                        <Button
                          onClick={() => setIsEditing(false)}
                          variant="outline"
                          className="flex-1"
                          disabled={isSaving}
                        >
                          Cancel
                        </Button>
                        <Button
                          onClick={handleSave}
                          className="flex-1 bg-green-600 hover:bg-green-700"
                          disabled={isSaving}
                        >
                          {isSaving ? (
                            <>
                              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                              Saving...
                            </>
                          ) : (
                            <>
                              <Save className="h-4 w-4 mr-2" />
                              Save Changes
                            </>
                          )}
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </ProtectedRoute>
  )
}
