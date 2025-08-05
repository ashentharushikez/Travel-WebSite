import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from "lucide-react"
import Navbar from "@/components/navbar"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[400px] bg-gradient-to-r from-green-900/80 to-blue-900/80">
        <div className="absolute inset-0">
          <Image src="/placeholder.svg?height=400&width=1200" alt="Contact us" fill className="object-cover" />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl text-white">
            <h1 className="text-4xl font-bold mb-4">Get in Touch</h1>
            <p className="text-xl text-gray-200">
              Ready to plan your Sri Lankan adventure? We're here to help make it happen
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Call Us</h3>
              <p className="text-gray-600 mb-2">+94 77 123 4567</p>
              <p className="text-gray-600">+94 11 234 5678</p>
              <p className="text-sm text-gray-500 mt-2">Available 24/7</p>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Email Us</h3>
              <p className="text-gray-600 mb-2">info@travelerschoicetoceylon.com</p>
              <p className="text-gray-600">bookings@travelerschoicetoceylon.com</p>
              <p className="text-sm text-gray-500 mt-2">Response within 2 hours</p>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Visit Us</h3>
              <p className="text-gray-600 mb-2">123 Galle Road</p>
              <p className="text-gray-600">Colombo 03, Sri Lanka</p>
              <p className="text-sm text-gray-500 mt-2">Open Mon-Sat 9AM-6PM</p>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">WhatsApp</h3>
              <p className="text-gray-600 mb-2">+94 77 123 4567</p>
              <p className="text-gray-600">Quick responses</p>
              <p className="text-sm text-gray-500 mt-2">Available 8AM-10PM</p>
            </Card>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Send us a Message</h2>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" placeholder="Your first name" className="mt-1" />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" placeholder="Your last name" className="mt-1" />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" placeholder="your.email@example.com" className="mt-1" />
                </div>

                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" placeholder="+1 (555) 123-4567" className="mt-1" />
                </div>

                <div>
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" placeholder="What's this about?" className="mt-1" />
                </div>

                <div>
                  <Label htmlFor="travelDates">Preferred Travel Dates</Label>
                  <Input id="travelDates" placeholder="e.g., March 15-25, 2024" className="mt-1" />
                </div>

                <div>
                  <Label htmlFor="groupSize">Group Size</Label>
                  <Input id="groupSize" placeholder="Number of travelers" className="mt-1" />
                </div>

                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your dream Sri Lankan adventure..."
                    rows={6}
                    className="mt-1"
                  />
                </div>

                <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3">
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                </Button>
              </form>
            </div>

            {/* Map and Office Hours */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Find Our Office</h2>

              {/* Map Placeholder */}
              <div className="relative h-64 bg-gray-200 rounded-lg mb-6 overflow-hidden">
                <Image
                  src="/placeholder.svg?height=300&width=500"
                  alt="Office location map"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                  <div className="bg-white p-4 rounded-lg shadow-lg">
                    <MapPin className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <p className="text-center font-semibold">Our Office Location</p>
                  </div>
                </div>
              </div>

              {/* Office Hours */}
              <Card className="p-6">
                <div className="flex items-center mb-4">
                  <Clock className="w-6 h-6 text-green-600 mr-2" />
                  <h3 className="text-xl font-semibold">Office Hours</h3>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Monday - Friday</span>
                    <span className="font-medium">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Saturday</span>
                    <span className="font-medium">9:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Sunday</span>
                    <span className="font-medium">Closed</span>
                  </div>
                  <div className="border-t pt-2 mt-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Emergency Support</span>
                      <span className="font-medium text-green-600">24/7 Available</span>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Quick Contact */}
              <Card className="p-6 mt-6">
                <h3 className="text-xl font-semibold mb-4">Need Immediate Assistance?</h3>
                <p className="text-gray-600 mb-4">
                  For urgent travel inquiries or if you're already in Sri Lanka and need support, call our 24/7
                  emergency line.
                </p>
                <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                  <Phone className="w-5 h-5 mr-2" />
                  Emergency Hotline: +94 77 999 8888
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Quick answers to common questions about traveling to Sri Lanka
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-2">What's the best time to visit Sri Lanka?</h3>
              <p className="text-gray-600">
                Sri Lanka can be visited year-round, but the best time depends on which region you're visiting. December
                to March is ideal for the west and south coasts, while April to September is perfect for the east coast.
              </p>
            </Card>
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-2">Do I need a visa to visit Sri Lanka?</h3>
              <p className="text-gray-600">
                Most visitors need an Electronic Travel Authorization (ETA) which can be obtained online before travel.
                We can assist you with the visa application process.
              </p>
            </Card>
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-2">What currency is used in Sri Lanka?</h3>
              <p className="text-gray-600">
                The Sri Lankan Rupee (LKR) is the local currency. US Dollars are widely accepted at hotels and tourist
                establishments. Credit cards are accepted in most places.
              </p>
            </Card>
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-2">Is Sri Lanka safe for tourists?</h3>
              <p className="text-gray-600">
                Yes, Sri Lanka is generally very safe for tourists. The local people are friendly and welcoming. We
                provide 24/7 support and our guides are trained in safety protocols.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-green-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Planning?</h2>
          <p className="text-xl mb-8 text-green-100 max-w-2xl mx-auto">
            Contact us today and let's create your perfect Sri Lankan adventure together
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-green-700 hover:bg-gray-100 px-8">
              Get Free Quote
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-green-700 px-8 bg-transparent"
            >
              Call Now: +94 77 123 4567
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
