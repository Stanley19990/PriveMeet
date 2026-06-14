import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Heart, Shield, Crown, Users, Award, Globe, Sparkles, CheckCircle, TrendingUp, Lock, Zap } from "lucide-react"

export default function About() {
  const stats = [
    { label: "Active Members", value: "100,000+", icon: Users },
    { label: "Verified Profiles", value: "50,000+", icon: CheckCircle },
    { label: "Success Stories", value: "2,500+", icon: Heart },
    { label: "Countries", value: "25+", icon: Globe },
  ]

  const features = [
    {
      icon: Shield,
      title: "Verified Profiles",
      description: "Every member goes through our rigorous verification process",
    },
    {
      icon: Crown,
      title: "Elite Community",
      description: "Connect with successful professionals and entrepreneurs",
    },
    {
      icon: Lock,
      title: "Privacy First",
      description: "Your privacy and discretion are our top priorities",
    },
    {
      icon: Sparkles,
      title: "Premium Experience",
      description: "Luxury features designed for discerning individuals",
    },
  ]

  const team = [
    {
      name: "Chia Stanley Mbeng",
      role: "CEO & Founder",
      image: "/placeholder.svg?height=200&width=200",
      bio: "Visionary leader with a passion for connecting elite singles worldwide. Stanford MBA with 15+ years in tech and luxury services.",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-pink-50">
      <Navigation />

      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Heart className="h-12 w-12 text-rose-600" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent">
              About PrivMeet Elite
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            The world's most exclusive dating platform for successful professionals, entrepreneurs, and elite singles
            seeking meaningful connections.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="border-0 shadow-xl bg-white/90 backdrop-blur-sm text-center">
              <CardContent className="p-6">
                <stat.icon className="h-8 w-8 text-rose-600 mx-auto mb-3" />
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Mission Section */}
        <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm mb-16">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold text-gray-900 mb-4">Our Mission</CardTitle>
          </CardHeader>
          <CardContent className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                At PrivMeet Elite, we believe that exceptional people deserve exceptional connections. Our mission is to
                create a sophisticated, secure, and exclusive environment where successful individuals can find
                meaningful relationships.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                We understand that your time is valuable and your privacy is paramount. That's why we've built a
                platform that combines cutting-edge technology with personalized service to deliver an unparalleled
                dating experience.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-rose-50 to-purple-50 p-6 rounded-xl">
                <TrendingUp className="h-8 w-8 text-rose-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Quality Over Quantity</h3>
                <p className="text-gray-700">
                  We focus on creating meaningful connections rather than endless swiping. Our curated community ensures
                  you meet like-minded individuals who share your values and aspirations.
                </p>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-rose-50 p-6 rounded-xl">
                <Zap className="h-8 w-8 text-purple-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Innovation & Excellence</h3>
                <p className="text-gray-700">
                  We continuously innovate to provide the most advanced matching algorithms, security features, and user
                  experience in the luxury dating space.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Features Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Why Choose PrivMeet Elite?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="border-0 shadow-xl bg-white/90 backdrop-blur-sm text-center">
                <CardContent className="p-6">
                  <feature.icon className="h-12 w-12 text-rose-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Leadership Section */}
        <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm mb-16">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold text-gray-900 mb-4">Leadership Team</CardTitle>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Meet the visionary leaders behind PrivMeet Elite, dedicated to revolutionizing how elite singles connect.
            </p>
          </CardHeader>
          <CardContent>
            <div className="max-w-2xl mx-auto">
              {team.map((member, index) => (
                <div key={index} className="text-center">
                  <Avatar className="h-32 w-32 mx-auto mb-6">
                    <AvatarImage src={member.image || "/placeholder.svg"} />
                    <AvatarFallback className="bg-gradient-to-r from-rose-400 to-purple-500 text-white text-2xl">
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{member.name}</h3>
                  <Badge className="bg-gradient-to-r from-rose-500 to-purple-600 text-white mb-4">{member.role}</Badge>
                  <p className="text-gray-700 leading-relaxed max-w-xl mx-auto">{member.bio}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Values Section */}
        <Card className="border-0 shadow-xl bg-gradient-to-r from-rose-500 to-purple-600 text-white mb-16">
          <CardContent className="p-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">Our Core Values</h2>
              <p className="text-rose-100 max-w-2xl mx-auto">
                These principles guide everything we do at PrivMeet Elite
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <Shield className="h-12 w-12 mx-auto mb-4 text-rose-200" />
                <h3 className="text-xl font-semibold mb-3">Trust & Security</h3>
                <p className="text-rose-100 text-sm">
                  We maintain the highest standards of security and privacy protection for our members.
                </p>
              </div>
              <div className="text-center">
                <Award className="h-12 w-12 mx-auto mb-4 text-rose-200" />
                <h3 className="text-xl font-semibold mb-3">Excellence</h3>
                <p className="text-rose-100 text-sm">
                  We strive for perfection in every aspect of our platform and service delivery.
                </p>
              </div>
              <div className="text-center">
                <Heart className="h-12 w-12 mx-auto mb-4 text-rose-200" />
                <h3 className="text-xl font-semibold mb-3">Authenticity</h3>
                <p className="text-rose-100 text-sm">
                  We foster genuine connections based on shared values and mutual respect.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Section */}
        <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Get in Touch</h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Have questions about PrivMeet Elite? Our dedicated team is here to help you navigate your journey to
              finding meaningful connections.
            </p>
            <div className="space-y-2">
              <p className="text-lg">
                <span className="font-semibold text-gray-900">Email:</span>{" "}
                <a href="mailto:privmeetteam@gmail.com" className="text-rose-600 hover:underline">
                  privmeetteam@gmail.com
                </a>
              </p>
              <p className="text-gray-600">We respond to all inquiries within 24 hours</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  )
}
