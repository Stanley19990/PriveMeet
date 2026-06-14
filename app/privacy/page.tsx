"use client"

import { Crown } from "lucide-react"
import Link from "next/link"

export default function PrivacyPage() {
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
          Privacy Policy
        </h1>

        <div className="max-w-4xl mx-auto space-y-8 text-gray-700">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Our Commitment to Your Privacy</h2>
            <p className="mb-4">
              At PrivMeet Elite, your privacy is our highest priority. This Privacy Policy explains how we collect, use,
              protect, and share your personal information when you use our exclusive dating platform. We implement
              military-grade security measures to ensure your data remains confidential and secure.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Information We Collect</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-800">Personal Information</h3>
                <ul className="list-disc list-inside space-y-1 mt-2">
                  <li>Name, age, and contact information</li>
                  <li>Profile photos and personal descriptions</li>
                  <li>Income verification documents</li>
                  <li>Professional and educational background</li>
                  <li>Dating preferences and relationship goals</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800">Usage Data</h3>
                <ul className="list-disc list-inside space-y-1 mt-2">
                  <li>Platform interaction patterns and preferences</li>
                  <li>Message content and communication history</li>
                  <li>Search queries and matching activity</li>
                  <li>Device information and IP addresses</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800">Financial Information</h3>
                <ul className="list-disc list-inside space-y-1 mt-2">
                  <li>Payment method details (securely encrypted)</li>
                  <li>Subscription and billing history</li>
                  <li>Income verification for premium features</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">How We Use Your Information</h2>
            <p className="mb-4">We use your information to provide and improve our elite dating services:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>
                <strong>Matching Services:</strong> Our AI algorithm uses your preferences and profile data to suggest
                compatible matches
              </li>
              <li>
                <strong>Profile Verification:</strong> We verify identities and income to maintain platform exclusivity
              </li>
              <li>
                <strong>Communication:</strong> Enable secure messaging and video calls between verified members
              </li>
              <li>
                <strong>Personalization:</strong> Customize your experience based on your preferences and behavior
              </li>
              <li>
                <strong>Safety & Security:</strong> Monitor for suspicious activity and protect against fraud
              </li>
              <li>
                <strong>Customer Support:</strong> Provide personalized assistance and resolve issues
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Advanced Privacy Controls</h2>
            <p className="mb-4">PrivMeet Elite offers industry-leading privacy features:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>
                <strong>Incognito Mode:</strong> Browse profiles completely anonymously
              </li>
              <li>
                <strong>Industry Blocking:</strong> Prevent colleagues and competitors from seeing your profile
              </li>
              <li>
                <strong>Photo Access Controls:</strong> Control who can view your photos and when
              </li>
              <li>
                <strong>Anonymous Calling:</strong> Make voice calls without revealing your phone number
              </li>
              <li>
                <strong>Secure Messaging:</strong> End-to-end encryption for all communications
              </li>
              <li>
                <strong>Location Privacy:</strong> Control location sharing and visibility
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Data Sharing and Disclosure</h2>
            <p className="mb-4">
              We do not sell your personal information. We may share limited data only in these circumstances:
            </p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>
                <strong>With Your Consent:</strong> When you explicitly authorize us to share information
              </li>
              <li>
                <strong>Service Providers:</strong> Trusted partners who help us operate our platform (under strict
                confidentiality agreements)
              </li>
              <li>
                <strong>Legal Requirements:</strong> When required by law or to protect our users' safety
              </li>
              <li>
                <strong>Business Transfers:</strong> In the event of a merger or acquisition (with continued privacy
                protection)
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Data Security</h2>
            <p className="mb-4">We implement multiple layers of security to protect your information:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>256-bit SSL encryption for all data transmission</li>
              <li>Advanced firewall protection and intrusion detection</li>
              <li>Regular security audits and penetration testing</li>
              <li>Secure data centers with 24/7 monitoring</li>
              <li>Employee background checks and privacy training</li>
              <li>Two-factor authentication for account access</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Your Rights and Choices</h2>
            <p className="mb-4">You have complete control over your personal information:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>
                <strong>Access:</strong> Request a copy of all personal data we have about you
              </li>
              <li>
                <strong>Correction:</strong> Update or correct any inaccurate information
              </li>
              <li>
                <strong>Deletion:</strong> Request deletion of your account and personal data
              </li>
              <li>
                <strong>Portability:</strong> Export your data in a machine-readable format
              </li>
              <li>
                <strong>Opt-Out:</strong> Unsubscribe from marketing communications
              </li>
              <li>
                <strong>Restriction:</strong> Limit how we process your information
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Data Retention</h2>
            <p className="mb-4">We retain your information only as long as necessary:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Active accounts: Data retained while your account is active</li>
              <li>Cancelled accounts: Profile data deleted within 90 days</li>
              <li>Financial records: Retained for 7 years for legal compliance</li>
              <li>Communication logs: Deleted after 2 years unless required for safety</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">International Data Transfers</h2>
            <p className="mb-4">
              If you're located outside our primary jurisdiction, your information may be transferred to and processed
              in countries with different privacy laws. We ensure adequate protection through appropriate safeguards and
              compliance with international privacy frameworks.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Children's Privacy</h2>
            <p className="mb-4">
              PrivMeet Elite is exclusively for adults aged 18 and over. We do not knowingly collect personal
              information from minors. If we discover that we have collected information from someone under 18, we will
              delete it immediately.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Updates to This Policy</h2>
            <p className="mb-4">
              We may update this Privacy Policy to reflect changes in our practices or applicable laws. We will notify
              you of any material changes through email and in-app notifications. Your continued use of our services
              after such changes constitutes acceptance of the updated policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Contact Our Privacy Team</h2>
            <p className="mb-4">
              For any privacy-related questions, concerns, or requests, please contact our dedicated privacy team:
            </p>
            <div className="bg-rose-50 p-4 rounded-lg">
              <p className="text-rose-600 font-semibold mb-2">
                <a href="mailto:privmeetteam@gmail.com" className="hover:underline">
                  privmeetteam@gmail.com
                </a>
              </p>
              <p className="text-sm text-gray-600">Subject line: "Privacy Inquiry - [Your Request Type]"</p>
              <p className="text-sm text-gray-600">Response time: Within 24 hours for privacy matters</p>
            </div>
          </section>

          <div className="text-sm text-gray-500 pt-8 border-t">
            <p>Last updated: January 2024</p>
            <p>PrivMeet Elite - Where Privacy Meets Luxury Dating</p>
          </div>
        </div>
      </div>
    </div>
  )
}
