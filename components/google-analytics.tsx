"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"
import { initGA, logPageView } from "@/lib/analytics"

export function GoogleAnalytics() {
  const pathname = usePathname()

  useEffect(() => {
    // Initialize Google Analytics
    const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
    if (measurementId) {
      initGA(measurementId)
    }
  }, [])

  useEffect(() => {
    // Track page views
    if (pathname) {
      logPageView(pathname)
    }
  }, [pathname])

  return null
}
