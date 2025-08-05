"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Car, X } from "lucide-react"

export default function FloatingCabButton() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="relative">
        {/* Close button */}
        <button
          onClick={() => setIsVisible(false)}
          className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs hover:bg-red-600 transition-colors z-10"
        >
          <X className="w-3 h-3" />
        </button>

        {/* Main clickable button */}
        <Link href="/book-cab">
          <Button
            size="lg"
            className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-6 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            <Car className="w-6 h-6 mr-2" />
            Book Cab
          </Button>
        </Link>

        {/* Pulsing ring animation */}
        <div className="absolute inset-0 rounded-full bg-yellow-400 opacity-30 animate-ping pointer-events-none"></div>
      </div>
    </div>
  )
}
