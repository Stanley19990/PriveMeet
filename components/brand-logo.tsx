import Link from "next/link"

type BrandLogoProps = {
  href?: string
  size?: "sm" | "md" | "lg"
  showText?: boolean
  className?: string
}

const sizeClasses = {
  sm: { mark: "h-8 w-8", text: "text-xl" },
  md: { mark: "h-10 w-10", text: "text-2xl" },
  lg: { mark: "h-14 w-14", text: "text-3xl" },
}

export function BrandLogo({ href, size = "md", showText = true, className = "" }: BrandLogoProps) {
  const content = (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 64 64"
        role="img"
        aria-label="PrivMeet logo"
        className={`${sizeClasses[size].mark} shrink-0`}
      >
        <defs>
          <linearGradient id="privmeetLogoGradient" x1="9" y1="7" x2="55" y2="58" gradientUnits="userSpaceOnUse">
            <stop stopColor="#be123c" />
            <stop offset="0.52" stopColor="#7c3aed" />
            <stop offset="1" stopColor="#0f766e" />
          </linearGradient>
          <filter id="privmeetLogoShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#111827" floodOpacity="0.18" />
          </filter>
        </defs>
        <path
          d="M32 5.5c8.7 0 17.6 3.8 22.2 7.2v16.1c0 14.4-8.9 24.5-22.2 29.7C18.7 53.3 9.8 43.2 9.8 28.8V12.7C14.4 9.3 23.3 5.5 32 5.5Z"
          fill="url(#privmeetLogoGradient)"
          filter="url(#privmeetLogoShadow)"
        />
        <path
          d="M19.2 22.5c0-4.1 3-7.2 7-7.2 2.5 0 4.5 1.1 5.8 3.1 1.3-2 3.3-3.1 5.8-3.1 4 0 7 3.1 7 7.2 0 7.5-8.5 12.4-12.8 16.5-4.3-4.1-12.8-9-12.8-16.5Z"
          fill="white"
          opacity="0.96"
        />
        <path
          d="M23.5 44.8c2.3-2.4 5.1-3.6 8.5-3.6s6.2 1.2 8.5 3.6"
          fill="none"
          stroke="white"
          strokeWidth="3.4"
          strokeLinecap="round"
          opacity="0.9"
        />
        <path
          d="M22.5 22.7c0-2.2 1.6-3.7 3.8-3.7 2 0 3.3 1.1 4 3"
          fill="none"
          stroke="#fecdd3"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.85"
        />
      </svg>
      {showText && (
        <span
          className={`${sizeClasses[size].text} font-bold bg-gradient-to-r from-rose-600 via-purple-600 to-teal-700 bg-clip-text text-transparent`}
        >
          PrivMeet
        </span>
      )}
    </div>
  )

  return href ? (
    <Link href={href} className="inline-flex items-center">
      {content}
    </Link>
  ) : (
    content
  )
}
