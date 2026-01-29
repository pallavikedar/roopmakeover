"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Phone,
  MapPin,
  Instagram,
  Facebook,
  MessageCircle,
  Sparkles,
  Heart,
  Crown,
  Star,
  Camera,
  Palette,
} from "lucide-react"

const services = [
  {
    name: "Bridal Makeup",
    icon: Crown,
    description: "Complete bridal transformation with traditional & modern looks",
    price: "Starting ₹8,000",
  },
  {
    name: "Party Makeup",
    icon: Sparkles,
    description: "Glamorous party looks for all occasions",
    price: "Starting ₹3,500",
  },
  { name: "Hair Styling", icon: Star, description: "Professional hair styling & updos", price: "Starting ₹2,500" },
  {
    name: "Photography Makeup",
    icon: Camera,
    description: "Camera-ready makeup for photoshoots",
    price: "Starting ₹4,000",
  },
  {
    name: "Special Occasions",
    icon: Heart,
    description: "Makeup for festivals, functions & celebrations",
    price: "Starting ₹3,000",
  },
  {
    name: "Makeup Consultation",
    icon: Palette,
    description: "Personalized makeup advice & tutorials",
    price: "Starting ₹1,500",
  },
]

const portfolioImages = [
  "/beautiful-indian-bridal-makeup-with-traditional-je.jpg",
  "/elegant-bridal-makeup-with-gold-jewelry-and-pink-l.jpg",
  "/glamorous-party-makeup-with-smokey-eyes-and-bold-l.jpg",
  "/traditional-indian-bride-with-heavy-makeup-and-maa.jpg",
  "/modern-bridal-makeup-with-subtle-colors-and-floral.jpg",
  "/reception-makeup-look-with-glittery-eyes-and-nude-.jpg",
]

export function BusinessCard() {
  const handleWhatsApp = () => {
    window.open("https://wa.me/918600044482", "_blank")
  }

  const handleInstagram = () => {
    window.open("https://www.instagram.com/roopsmakeover.nagpur", "_blank")
  }

  const handleFacebook = () => {
    window.open("https://www.facebook.com/p/Roopsmakeover-Nagpur-100076038788298/", "_blank")
  }

  const handleLocation = () => {
    window.open("https://share.google/B0Px56adEFgThMfLX8600044483", "_blank")
  }

  const handleCall = () => {
    window.open("tel:+918600044482", "_blank")
  }

  return (
    <div className="min-h-screen bg-background p-2 sm:p-4 md:p-6">
      <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
        {/* Header Section */}
        <Card className="overflow-hidden bg-gradient-to-br from-primary to-secondary text-primary-foreground shadow-lg">
          <CardContent className="p-4 sm:p-6 md:p-8 text-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 mx-auto mb-3 sm:mb-4 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <Crown className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12" />
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1 sm:mb-2 text-balance">Roops Makeover</h1>
            <p className="text-lg sm:text-xl opacity-90 mb-2 sm:mb-4">Nagpur</p>
            <p className="text-sm sm:text-base md:text-lg opacity-80 text-pretty px-2">
              {"Professional Bridal & Party Makeup Artist"}
            </p>
            <div className="mt-4 flex flex-col sm:flex-row gap-2 sm:gap-4 justify-center items-center text-xs sm:text-sm opacity-75">
              <span>📞 Available: 9 AM - 8 PM</span>
              <span className="hidden sm:inline">•</span>
              <span>✨ 5+ Years Experience</span>
              <span className="hidden sm:inline">•</span>
              <span>🏆 500+ Happy Brides</span>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Contact Information */}
          <Card className="lg:col-span-1 shadow-md">
            <CardContent className="p-4 sm:p-6">
              <h2 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4 text-card-foreground">Contact Details</h2>
              <div className="mb-4 p-3 bg-muted/30 rounded-lg">
                <h3 className="font-medium text-sm mb-2">Business Information</h3>
                <div className="space-y-1 text-xs text-muted-foreground">
                  <p>📍 Nagpur, Maharashtra</p>
                  <p>🕒 Mon-Sun: 9:00 AM - 8:00 PM</p>
                  <p>💄 Home Service Available</p>
                  <p>📋 Advance Booking Required</p>
                </div>
              </div>

              <div className="space-y-3 sm:space-y-4">
                <Button
                  variant="outline"
                  className="w-full justify-start gap-2 sm:gap-3 h-auto p-3 sm:p-4 bg-transparent hover:bg-muted/50 transition-all"
                  onClick={handleCall}
                >
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0" />
                  <div className="text-left min-w-0">
                    <div className="font-medium text-sm sm:text-base">Call Now</div>
                    <div className="text-xs sm:text-sm text-muted-foreground">8600044482</div>
                  </div>
                </Button>

                <Button
                  variant="outline"
                  className="w-full justify-start gap-2 sm:gap-3 h-auto p-3 sm:p-4 bg-green-50/80 hover:bg-green-100/80 border-green-200/80 transition-all"
                  onClick={handleWhatsApp}
                >
                  <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 flex-shrink-0" />
                  <div className="text-left min-w-0">
                    <div className="font-medium text-green-700 text-sm sm:text-base">WhatsApp</div>
                    <div className="text-xs sm:text-sm text-green-600">Quick booking & queries</div>
                  </div>
                </Button>

                <Button
                  variant="outline"
                  className="w-full justify-start gap-2 sm:gap-3 h-auto p-3 sm:p-4 bg-pink-50/80 hover:bg-pink-100/80 border-pink-200/80 transition-all"
                  onClick={handleInstagram}
                >
                  <Instagram className="w-4 h-4 sm:w-5 sm:h-5 text-pink-600 flex-shrink-0" />
                  <div className="text-left min-w-0">
                    <div className="font-medium text-pink-700 text-sm sm:text-base">Instagram</div>
                    <div className="text-xs sm:text-sm text-pink-600">@roopsmakeover.nagpur</div>
                  </div>
                </Button>

                <Button
                  variant="outline"
                  className="w-full justify-start gap-2 sm:gap-3 h-auto p-3 sm:p-4 bg-blue-50/80 hover:bg-blue-100/80 border-blue-200/80 transition-all"
                  onClick={handleFacebook}
                >
                  <Facebook className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 flex-shrink-0" />
                  <div className="text-left min-w-0">
                    <div className="font-medium text-blue-700 text-sm sm:text-base">Facebook</div>
                    <div className="text-xs sm:text-sm text-blue-600">Roopsmakeover Nagpur</div>
                  </div>
                </Button>

                <Button
                  variant="outline"
                  className="w-full justify-start gap-2 sm:gap-3 h-auto p-3 sm:p-4 bg-transparent hover:bg-muted/50 transition-all"
                  onClick={handleLocation}
                >
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0" />
                  <div className="text-left min-w-0">
                    <div className="font-medium text-sm sm:text-base">Location</div>
                    <div className="text-xs sm:text-sm text-muted-foreground">View on Google Maps</div>
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Services Section */}
          <Card className="lg:col-span-2 shadow-md">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <h2 className="text-xl sm:text-2xl font-semibold text-card-foreground">Our Services</h2>
                <Badge variant="secondary" className="gap-1 text-xs">
                  <Sparkles className="w-3 h-3" />
                  Professional
                </Badge>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:gap-4">
                {services.map((service, index) => {
                  const IconComponent = service.icon
                  return (
                    <div
                      key={index}
                      className="flex items-start gap-2 sm:gap-3 p-3 sm:p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors border border-transparent hover:border-primary/20"
                    >
                      <div className="p-1.5 sm:p-2 rounded-full bg-primary/10 flex-shrink-0">
                        <IconComponent className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-medium text-card-foreground text-sm sm:text-base">{service.name}</h3>
                            <p className="text-xs sm:text-sm text-muted-foreground mt-1">{service.description}</p>
                          </div>
                          <Badge variant="outline" className="text-xs font-medium ml-2 flex-shrink-0">
                            {service.price}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="mt-4 p-3 bg-primary/5 rounded-lg border border-primary/10">
                <p className="text-xs sm:text-sm text-muted-foreground text-center">
                  💡 <strong>Note:</strong> Prices may vary based on requirements. Free consultation available. Home
                  service charges extra.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Portfolio Gallery */}
        <Card className="shadow-md">
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <h2 className="text-xl sm:text-2xl font-semibold text-card-foreground">Portfolio Gallery</h2>
              <Badge variant="secondary" className="gap-1 text-xs sm:text-sm">
                <Sparkles className="w-3 h-3" />
                Featured Work
              </Badge>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-4">
              {portfolioImages.map((image, index) => (
                <div
                  key={index}
                  className="aspect-square rounded-lg overflow-hidden bg-muted hover:scale-105 transition-transform cursor-pointer group shadow-sm"
                >
                  <img
                    src={image || "/placeholder.svg"}
                    alt={`Makeup portfolio ${index + 1}`}
                    className="w-full h-full object-cover group-hover:brightness-110 transition-all"
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <Card className="bg-gradient-to-br from-secondary to-accent text-secondary-foreground shadow-lg">
          <CardContent className="p-4 sm:p-6 md:p-8 text-center">
            <h3 className="text-xl sm:text-2xl font-bold mb-2">Ready to Look Stunning?</h3>
            <p className="text-sm sm:text-base md:text-lg opacity-90 mb-4 sm:mb-6 text-pretty px-2">
              Book your appointment today and let us create the perfect look for your special day
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Button
                size="lg"
                variant="secondary"
                onClick={handleWhatsApp}
                className="bg-white/20 hover:bg-white/30 text-white border-white/30 text-sm sm:text-base"
              >
                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                Book via WhatsApp
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={handleCall}
                className="bg-white/10 hover:bg-white/20 text-white border-white/30 text-sm sm:text-base"
              >
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                Call Now
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
