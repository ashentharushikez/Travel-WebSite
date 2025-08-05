import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Award, Users, Globe, Heart, Star } from "lucide-react"
import Navbar from "@/components/navbar"

export default function AboutPage() {
  const teamMembers = [
    {
      name: "Rajesh Fernando",
      position: "Founder & CEO",
      image: "/placeholder.svg?height=300&width=300",
      description:
        "With over 15 years in Sri Lankan tourism, Rajesh founded the company to share his love for his homeland.",
    },
    {
      name: "Priya Wickramasinghe",
      position: "Head of Operations",
      image: "/placeholder.svg?height=300&width=300",
      description: "Priya ensures every tour runs smoothly with her attention to detail and operational expertise.",
    },
    {
      name: "Chaminda Silva",
      position: "Senior Tour Guide",
      image: "/placeholder.svg?height=300&width=300",
      description: "A passionate storyteller who brings Sri Lankan history and culture to life for our guests.",
    },
    {
      name: "Nayomi Perera",
      position: "Customer Relations Manager",
      image: "/placeholder.svg?height=300&width=300",
      description: "Nayomi ensures every guest has an exceptional experience from booking to departure.",
    },
  ]

  const achievements = [
    { number: "2000+", label: "Happy Travelers" },
    { number: "15+", label: "Years Experience" },
    { number: "50+", label: "Tour Packages" },
    { number: "4.9", label: "Average Rating" },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[400px] bg-gradient-to-r from-green-900/80 to-blue-900/80">
        <div className="absolute inset-0">
          <Image src="/placeholder.svg?height=400&width=1200" alt="About us" fill className="object-cover" />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl text-white">
            <h1 className="text-4xl font-bold mb-4">About Traveler's Choice</h1>
            <p className="text-xl text-gray-200">
              Passionate about Sri Lanka, dedicated to creating unforgettable experiences
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4">
                Founded in 2010, Traveler's Choice to Ceylon began as a dream to share the incredible beauty and rich
                culture of Sri Lanka with the world. What started as a small family business has grown into one of Sri
                Lanka's most trusted travel companies.
              </p>
              <p className="text-gray-600 mb-4">
                We believe that travel should be more than just visiting places – it should be about creating
                connections, understanding cultures, and making memories that last a lifetime. Our team of passionate
                locals works tirelessly to ensure every guest experiences the true essence of Sri Lankan hospitality.
              </p>
              <p className="text-gray-600 mb-6">
                From the ancient kingdoms of the Cultural Triangle to the pristine beaches of the south coast, from the
                misty mountains of the hill country to the wildlife-rich national parks, we showcase the very best of
                our beautiful island nation.
              </p>
              <Button className="bg-orange-600 hover:bg-orange-700">Learn More About Our Tours</Button>
            </div>
            <div className="relative h-96">
              <Image
                src="/placeholder.svg?height=400&width=500"
                alt="Our story"
                fill
                className="object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Achievements</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Over the years, we've been honored to serve thousands of travelers and receive recognition for our service
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">{achievement.number}</div>
                <div className="text-gray-600 font-medium">{achievement.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              These core values guide everything we do and shape every experience we create
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Passion</h3>
              <p className="text-gray-600">
                We're passionate about Sri Lanka and love sharing its beauty with the world
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Excellence</h3>
              <p className="text-gray-600">We strive for excellence in every aspect of our service and operations</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Community</h3>
              <p className="text-gray-600">We support local communities and promote sustainable tourism practices</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Authenticity</h3>
              <p className="text-gray-600">We provide authentic experiences that showcase the real Sri Lanka</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our dedicated team of travel professionals is here to make your Sri Lankan adventure unforgettable
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="text-center overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-64">
                  <Image src={member.image || "/placeholder.svg"} alt={member.name} fill className="object-cover" />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                  <p className="text-green-600 font-medium mb-3">{member.position}</p>
                  <p className="text-gray-600 text-sm">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Awards & Recognition</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We're honored to have received recognition for our commitment to excellence in Sri Lankan tourism
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center p-8">
              <Award className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Best Tour Operator 2023</h3>
              <p className="text-gray-600">Sri Lanka Tourism Awards</p>
            </Card>
            <Card className="text-center p-8">
              <Star className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Excellence in Service</h3>
              <p className="text-gray-600">TripAdvisor Certificate of Excellence</p>
            </Card>
            <Card className="text-center p-8">
              <Globe className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Sustainable Tourism</h3>
              <p className="text-gray-600">Green Tourism Certification</p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-green-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Experience Sri Lanka?</h2>
          <p className="text-xl mb-8 text-green-100 max-w-2xl mx-auto">
            Let our experienced team create the perfect Sri Lankan adventure for you
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-green-700 hover:bg-gray-100 px-8">
              View Our Tours
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-green-700 px-8 bg-transparent"
            >
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
