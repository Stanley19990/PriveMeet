"use client"

import { Crown } from "lucide-react"
import Link from "next/link"

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-rose-100">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Crown className="h-8 w-8 text-rose-600" />
            <span className="text-2xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent">
              PrivMeet
            </span>
          </Link>
        </div>
      </header>

      <div className="container mx-auto py-12 px-4">
        <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent">
          Terms of Service
        </h1>

        <div className="max-w-4xl mx-auto space-y-8 text-gray-700">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">1. Acceptance of Terms</h2>
            <p className="mb-4">
              Welcome to PrivMeet Elite! These Terms of Service ("Terms") govern your use of our premium dating platform
              and services. By accessing or using our services, you agree to be bound by these Terms and our Privacy
              Policy. If you do not agree to these Terms, you may not use our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">2. Description of Service</h2>
            <p className="mb-4">
              PrivMeet Elite is an exclusive dating platform designed for high-net-worth individuals, successful
              professionals, and elite singles seeking meaningful relationships. Our services include:
            </p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Profile creation and verification services</li>
              <li>Advanced matching algorithms</li>
              <li>Premium messaging and communication features</li>
              <li>Exclusive events and networking opportunities</li>
              <li>Concierge dating services</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">3. Eligibility and Account Registration</h2>
            <p className="mb-4">To use our services, you must:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Be at least 18 years of age</li>
              <li>Provide accurate and complete information during registration</li>
              <li>Meet our income verification requirements for premium features</li>
              <li>Comply with all applicable laws and regulations</li>
              <li>Maintain the confidentiality of your account credentials</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">4. User Conduct and Responsibilities</h2>
            <p className="mb-4">You agree to use our services responsibly and in accordance with these guidelines:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Provide truthful and accurate information in your profile</li>
              <li>Treat other members with respect and courtesy</li>
              <li>Not engage in harassment, abuse, or inappropriate behavior</li>
              <li>Not use the platform for commercial purposes without authorization</li>
              <li>Not share or distribute other members' personal information</li>
              <li>Report any suspicious or inappropriate behavior to our support team</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">5. Premium Subscriptions and Payments</h2>
            <p className="mb-4">Our premium subscription plans include:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>
                <strong>1 Month Premium:</strong> $25/month
              </li>
              <li>
                <strong>3 Months Premium:</strong> $65 (Save $10)
              </li>
              <li>
                <strong>6 Months Premium:</strong> $150 (Save $50)
              </li>
            </ul>
            <p className="mb-4">
              Subscriptions automatically renew unless cancelled. You may cancel at any time through your account
              settings. Refunds are provided according to our refund policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">6. Privacy and Data Protection</h2>
            <p className="mb-4">
              We take your privacy seriously and implement industry-leading security measures to protect your personal
              information. Our Privacy Policy details how we collect, use, and protect your data. Key privacy features
              include:
            </p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>End-to-end encryption for messages</li>
              <li>Secure photo sharing with access controls</li>
              <li>Anonymous browsing options</li>
              <li>Industry blocking to prevent workplace visibility</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">7. Intellectual Property</h2>
            <p className="mb-4">
              All content on our platform, including but not limited to text, graphics, logos, images, and software, is
              protected by copyright and other intellectual property laws. You may not use our content without our
              express written permission.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">8. Disclaimer of Warranties</h2>
            <p className="mb-4">
              Our services are provided "as is" without any warranties, express or implied. While we strive to provide a
              high-quality experience, we cannot guarantee specific outcomes or results from using our platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">9. Limitation of Liability</h2>
            <p className="mb-4">
              To the maximum extent permitted by law, PrivMeet Elite shall not be liable for any indirect, incidental,
              special, consequential, or punitive damages arising out of your use of our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">10. Termination</h2>
            <p className="mb-4">
              We may terminate or suspend your account at any time for violations of these Terms or for any other reason
              at our sole discretion. You may also terminate your account at any time through your account settings.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">11. Governing Law</h2>
            <p className="mb-4">
              These Terms are governed by and construed in accordance with the laws of the jurisdiction where PrivMeet
              Elite is incorporated, without regard to conflict of law principles.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">12. Changes to Terms</h2>
            <p className="mb-4">
              We may update these Terms from time to time to reflect changes in our services or applicable laws. We will
              notify you of any material changes by posting the updated Terms on our platform and sending you a
              notification.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">13. Contact Information</h2>
            <p className="mb-4">
              If you have any questions about these Terms of Service, please contact our support team:
            </p>
            <p className="text-rose-600 font-semibold">
              <a href="mailto:privmeetteam@gmail.com" className="hover:underline">
                privmeetteam@gmail.com
              </a>
            </p>
          </section>

          <div className="text-sm text-gray-500 pt-8 border-t">
            <p>Last updated: January 2024</p>
            <p>PrivMeet Elite - Premium Dating for Sophisticated Singles</p>
          </div>
        </div>
      </div>
    </div>
  )
}
