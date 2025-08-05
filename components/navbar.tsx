"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Phone, ChevronDown, Menu, X } from "lucide-react"
import { usePathname } from "next/navigation"

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isPagesOpen, setIsPagesOpen] = useState(false)
  const pathname = usePathname()

  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true
    if (path !== "/" && pathname.startsWith(path)) return true
    return false
  }

  const pagesDropdownItems = [
    { href: "/gallery", label: "Photo Gallery" },
    { href: "/blog", label: "Travel Blog" },
    { href: "/testimonials", label: "Testimonials" },
    { href: "/faq", label: "FAQ" },
  ]

  return (
    <header className="bg-gray-700 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Image src="/placeholder.svg?height=40&width=40" alt="Logo" width={40} height={40} className="rounded" />
            <div>
              <h1 className="text-xl font-bold text-green-400">Traveler's Choice</h1>
              <p className="text-sm text-gray-300">to Ceylon</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className={`font-medium transition-colors ${
                isActive("/") ? "text-orange-400 border-b-2 border-orange-400 pb-1" : "text-white hover:text-orange-400"
              }`}
            >
              HOME
            </Link>
            <Link
              href="/tours"
              className={`font-medium transition-colors ${
                isActive("/tours")
                  ? "text-orange-400 border-b-2 border-orange-400 pb-1"
                  : "text-white hover:text-orange-400"
              }`}
            >
              DESTINATION
            </Link>
            <Link
              href="/packages"
              className={`font-medium transition-colors ${
                isActive("/packages")
                  ? "text-orange-400 border-b-2 border-orange-400 pb-1"
                  : "text-white hover:text-orange-400"
              }`}
            >
              PACKAGES
            </Link>
            <Link
              href="/tailor-made-tours"
              className={`font-medium transition-colors ${
                isActive("/tailor-made-tours")
                  ? "text-orange-400 border-b-2 border-orange-400 pb-1"
                  : "text-white hover:text-orange-400"
              }`}
            >
              TAILOR MADE TOURS
            </Link>
            <Link
              href="/hotels"
              className={`font-medium transition-colors ${
                isActive("/hotels")
                  ? "text-orange-400 border-b-2 border-orange-400 pb-1"
                  : "text-white hover:text-orange-400"
              }`}
            >
              HOTELS
            </Link>
            <Link
              href="/transport"
              className={`font-medium transition-colors ${
                isActive("/transport")
                  ? "text-orange-400 border-b-2 border-orange-400 pb-1"
                  : "text-white hover:text-orange-400"
              }`}
            >
              TRANSPORT
            </Link>
            <Link
              href="/about"
              className={`font-medium transition-colors ${
                isActive("/about")
                  ? "text-orange-400 border-b-2 border-orange-400 pb-1"
                  : "text-white hover:text-orange-400"
              }`}
            >
              ABOUT US
            </Link>

            {/* Pages Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsPagesOpen(!isPagesOpen)}
                className={`font-medium transition-colors flex items-center space-x-1 ${
                  pagesDropdownItems.some((item) => isActive(item.href))
                    ? "text-orange-400 border-b-2 border-orange-400 pb-1"
                    : "text-white hover:text-orange-400"
                }`}
              >
                <span>PAGES</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${isPagesOpen ? "rotate-180" : ""}`} />
              </button>

              {isPagesOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-md shadow-lg py-2 z-50">
                  {pagesDropdownItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-orange-400 transition-colors"
                      onClick={() => setIsPagesOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/contact"
              className={`font-medium transition-colors ${
                isActive("/contact")
                  ? "text-orange-400 border-b-2 border-orange-400 pb-1"
                  : "text-white hover:text-orange-400"
              }`}
            >
              CONTACT
            </Link>
          </nav>

          {/* Right side - Phone and Book Now */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-gray-300">
              <Phone className="w-4 h-4" />
              <span>+94 77 123 4567</span>
            </div>
            <Link href="/book">
              <Button className="bg-orange-500 hover:bg-orange-600 text-white">Book Now</Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white hover:text-orange-400">
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-gray-800 py-4">
            <nav className="flex flex-col space-y-4">
              <Link
                href="/"
                className={`font-medium transition-colors px-4 py-2 ${
                  isActive("/") ? "text-orange-400" : "text-white hover:text-orange-400"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                HOME
              </Link>
              <Link
                href="/tours"
                className={`font-medium transition-colors px-4 py-2 ${
                  isActive("/tours") ? "text-orange-400" : "text-white hover:text-orange-400"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                DESTINATION
              </Link>
              <Link
                href="/packages"
                className={`font-medium transition-colors px-4 py-2 ${
                  isActive("/packages") ? "text-orange-400" : "text-white hover:text-orange-400"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                PACKAGES
              </Link>
              <Link
                href="/tailor-made-tours"
                className={`font-medium transition-colors px-4 py-2 ${
                  isActive("/tailor-made-tours") ? "text-orange-400" : "text-white hover:text-orange-400"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                TAILOR MADE TOURS
              </Link>
              <Link
                href="/hotels"
                className={`font-medium transition-colors px-4 py-2 ${
                  isActive("/hotels") ? "text-orange-400" : "text-white hover:text-orange-400"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                HOTELS
              </Link>
              <Link
                href="/transport"
                className={`font-medium transition-colors px-4 py-2 ${
                  isActive("/transport") ? "text-orange-400" : "text-white hover:text-orange-400"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                TRANSPORT
              </Link>
              <Link
                href="/about"
                className={`font-medium transition-colors px-4 py-2 ${
                  isActive("/about") ? "text-orange-400" : "text-white hover:text-orange-400"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                ABOUT US
              </Link>

              {/* Mobile Pages Submenu */}
              <div className="px-4">
                <button
                  onClick={() => setIsPagesOpen(!isPagesOpen)}
                  className="font-medium text-white hover:text-orange-400 flex items-center space-x-1 py-2"
                >
                  <span>PAGES</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${isPagesOpen ? "rotate-180" : ""}`} />
                </button>
                {isPagesOpen && (
                  <div className="ml-4 mt-2 space-y-2">
                    {pagesDropdownItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block text-gray-300 hover:text-orange-400 py-1 transition-colors"
                        onClick={() => {
                          setIsMenuOpen(false)
                          setIsPagesOpen(false)
                        }}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/contact"
                className={`font-medium transition-colors px-4 py-2 ${
                  isActive("/contact") ? "text-orange-400" : "text-white hover:text-orange-400"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                CONTACT
              </Link>

              {/* Mobile contact info and button */}
              <div className="px-4 pt-4 border-t border-gray-600">
                <div className="flex items-center space-x-2 text-sm text-gray-300 mb-4">
                  <Phone className="w-4 h-4" />
                  <span>+94 77 123 4567</span>
                </div>
                <Link href="/book" onClick={() => setIsMenuOpen(false)}>
                  <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">Book Now</Button>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
