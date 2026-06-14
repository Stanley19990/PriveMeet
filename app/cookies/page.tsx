import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Cookie, Shield, Settings, Eye } from "lucide-react"

export default function CookiesPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-pink-50">
      <Navigation />

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Cookie className="h-12 w-12 text-rose-600" />
              <h1 className="text-4xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent">
                Cookie Policy
              </h1>
            </div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Learn how PrivMeet Elite uses cookies to enhance your experience and protect your privacy
            </p>
            <p className="text-sm text-gray-500 mt-4">Last updated: January 2024</p>
          </div>

          <div className="space-y-8">
            {/* What Are Cookies */}
            <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-rose-600">
                  <Cookie className="h-6 w-6" />
                  What Are Cookies?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Cookies are small text files that are stored on your device when you visit our website. They help us
                  provide you with a better experience by remembering your preferences, keeping you logged in, and
                  analyzing how you use our platform.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  PrivMeet Elite uses cookies responsibly and in accordance with applicable privacy laws. We are
                  committed to transparency about how we collect and use your information.
                </p>
              </CardContent>
            </Card>

            {/* Types of Cookies */}
            <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-rose-600">
                  <Settings className="h-6 w-6" />
                  Types of Cookies We Use
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="border-l-4 border-rose-500 pl-4">
                    <h3 className="font-semibold text-gray-900 mb-2">Essential Cookies</h3>
                    <p className="text-gray-700">
                      These cookies are necessary for the website to function properly. They enable core functionality
                      such as security, network management, and accessibility. You cannot opt-out of these cookies.
                    </p>
                    <ul className="list-disc list-inside text-gray-600 mt-2 space-y-1">
                      <li>Authentication and login status</li>
                      <li>Security and fraud prevention</li>
                      <li>Load balancing and performance</li>
                    </ul>
                  </div>

                  <div className="border-l-4 border-purple-500 pl-4">
                    <h3 className="font-semibold text-gray-900 mb-2">Functional Cookies</h3>
                    <p className="text-gray-700">
                      These cookies enable enhanced functionality and personalization. They may be set by us or by third
                      party providers whose services we have added to our pages.
                    </p>
                    <ul className="list-disc list-inside text-gray-600 mt-2 space-y-1">
                      <li>Language and region preferences</li>
                      <li>User interface customization</li>
                      <li>Chat and messaging features</li>
                    </ul>
                  </div>

                  <div className="border-l-4 border-blue-500 pl-4">
                    <h3 className="font-semibold text-gray-900 mb-2">Analytics Cookies</h3>
                    <p className="text-gray-700">
                      These cookies help us understand how visitors interact with our website by collecting and
                      reporting information anonymously.
                    </p>
                    <ul className="list-disc list-inside text-gray-600 mt-2 space-y-1">
                      <li>Page views and user behavior</li>
                      <li>Feature usage statistics</li>
                      <li>Performance monitoring</li>
                    </ul>
                  </div>

                  <div className="border-l-4 border-green-500 pl-4">
                    <h3 className="font-semibold text-gray-900 mb-2">Marketing Cookies</h3>
                    <p className="text-gray-700">
                      These cookies are used to deliver advertisements more relevant to you and your interests. They may
                      also be used to limit the number of times you see an advertisement.
                    </p>
                    <ul className="list-disc list-inside text-gray-600 mt-2 space-y-1">
                      <li>Targeted advertising</li>
                      <li>Social media integration</li>
                      <li>Cross-platform tracking (with consent)</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Third-Party Cookies */}
            <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-rose-600">
                  <Shield className="h-6 w-6" />
                  Third-Party Cookies
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  We may use third-party services that set their own cookies. These services help us provide better
                  functionality and analyze our website performance:
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2">Google Analytics</h4>
                    <p className="text-sm text-gray-600">
                      Helps us understand user behavior and improve our platform performance.
                    </p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2">Stripe</h4>
                    <p className="text-sm text-gray-600">
                      Processes payments securely and prevents fraudulent transactions.
                    </p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2">Social Media</h4>
                    <p className="text-sm text-gray-600">
                      Enables social sharing and login functionality through platforms like Facebook and Google.
                    </p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2">Customer Support</h4>
                    <p className="text-sm text-gray-600">Powers our chat support system and help desk functionality.</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Managing Cookies */}
            <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-rose-600">
                  <Eye className="h-6 w-6" />
                  Managing Your Cookie Preferences
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  You have several options for managing cookies on our website:
                </p>
                <div className="space-y-4">
                  <div className="bg-rose-50 p-4 rounded-lg border border-rose-200">
                    <h4 className="font-semibold text-rose-900 mb-2">Browser Settings</h4>
                    <p className="text-rose-800 text-sm">
                      Most web browsers allow you to control cookies through their settings preferences. You can set
                      your browser to refuse cookies or alert you when cookies are being sent.
                    </p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                    <h4 className="font-semibold text-purple-900 mb-2">Cookie Consent Banner</h4>
                    <p className="text-purple-800 text-sm">
                      When you first visit our website, you'll see a cookie consent banner where you can choose which
                      types of cookies to accept or reject.
                    </p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <h4 className="font-semibold text-blue-900 mb-2">Account Settings</h4>
                    <p className="text-blue-800 text-sm">
                      Premium members can manage their cookie preferences through their account settings page.
                    </p>
                  </div>
                </div>
                <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                  <p className="text-amber-800 text-sm">
                    <strong>Please note:</strong> Disabling certain cookies may affect the functionality of our website
                    and your user experience.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Updates to Policy */}
            <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-rose-600">Updates to This Policy</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  We may update this Cookie Policy from time to time to reflect changes in our practices or for other
                  operational, legal, or regulatory reasons. We will notify you of any material changes by posting the
                  new policy on this page and updating the "Last updated" date.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  We encourage you to review this policy periodically to stay informed about how we use cookies and
                  protect your information.
                </p>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card className="border-0 shadow-xl bg-gradient-to-r from-rose-500 to-purple-600 text-white">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-4">Questions About Our Cookie Policy?</h3>
                <p className="mb-6 opacity-90">
                  If you have any questions about this Cookie Policy or our privacy practices, please don't hesitate to
                  contact us.
                </p>
                <div className="space-y-2">
                  <p className="font-semibold">Email: privmeetteam@gmail.com</p>
                  <p>We're here to help and will respond within 24 hours.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
