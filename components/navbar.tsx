"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

export function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-8">
          <Link href="/" className="text-xl font-semibold text-foreground">
            Image Predictor
          </Link>
          <div className="flex space-x-6">
            <Link
              href="/"
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                pathname === "/" ? "text-primary" : "text-muted-foreground",
              )}
            >
              Home
            </Link>
            <Link
              href="/history"
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                pathname === "/history" ? "text-primary" : "text-muted-foreground",
              )}
            >
              History
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
