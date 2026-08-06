"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import Link from "next/link"
import Image from "next/image"
import { Users, Cog, ArrowRight, Star } from "lucide-react"
import { AnimatedSection } from "./animated-section"
import { useLanguage } from "@/lib/language-context"

const vehicles = [
  {
    name: "Toyota RAV4 2024",
    type: "VVIP Class",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1_7.JPG-nZrGmqN07Kuhj9qDVHmgE4oowUjDvD.jpeg",
    seats: 5,
    transmission: "Automatic",
    fuelType: "Petrol",
    driveType: "AWD",
    rating: 4.9,
    features: ["Air Conditioning", "GPS Navigation", "Bluetooth", "Leather Seats", "AWD", "Cruise Control"],
  },
  {
    name: "Land Cruiser LC 300 V6",
    type: "VVIP Class",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/10-WrxsMDFksxi3P5qPvkrPk7pmDqVrIe.jpg",
    seats: 5,
    transmission: "Automatic",
    fuelType: "Petrol",
    driveType: "4WD",
    rating: 5.0,
    features: ["Air Conditioning", "GPS Navigation", "Bluetooth", "Premium Sound", "Sunroof", "Heated Seats"],
  },
  {
    name: "Land Cruiser 250 Series",
    type: "VVIP Class",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1_1.JPG-Zi80ljBntElUSKTW4XNceq6YEPJuti.jpeg",
    imagePosition: "object-cover",
    seats: 5,
    transmission: "Automatic",
    fuelType: "Diesel",
    driveType: "4WD",
    rating: 5.0,
    features: ["Air Conditioning", "GPS Navigation", "Bluetooth", "Premium Sound", "Panoramic Sunroof", "Entertainment Screens"],
  },
]

export function Fleet() {
  const { t } = useLanguage()

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <AnimatedSection animation="fade-up" className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 bg-[#f39c12]/10 text-[#f39c12] text-sm font-semibold rounded-full mb-4">
            {t("fleet.sectionLabel")}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">{t("fleet.homeTitle")}</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-6">
            {t("fleet.homeSubtitle")}
          </p>
          <Button
            asChild
            variant="outline"
            className="border-[#f39c12] text-[#f39c12] hover:bg-[#f39c12] hover:text-white bg-transparent group"
          >
            <Link href="/fleet" className="flex items-center gap-2">
              {t("fleet.browseAll")}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
          {/* Video Showcase */}
          <div className="flex flex-col rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 h-full">
            <video
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download-EcUJPjGxQsl3NcOqyAoOWjMRcl0r6u.mp4"
              controls
              autoPlay
              muted
              loop
              className="w-full aspect-video bg-black"
              style={{ objectFit: "cover" }}
            />
            <div className="bg-gradient-to-br from-[#f39c12] to-[#e67e22] p-4 md:p-6 flex-grow flex flex-col justify-center">
              <h3 className="text-lg md:text-xl font-bold text-white mb-2">Premium Fleet Tour</h3>
              <p className="text-white/90 text-sm md:text-base">Discover our collection of luxury vehicles</p>
            </div>
          </div>

          {vehicles.map((vehicle, index) => (
            <AnimatedSection key={index} animation="fade-up" delay={index * 0.1}>
              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer group h-full">
                    <Card className="overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-[#f39c12]/10 border-0 bg-white h-full flex flex-col">
                      {/* Image container */}
                      <div className="relative overflow-hidden flex-shrink-0">
                        {/* Rating badge */}
                        <div className="absolute top-3 right-3 flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full shadow-sm z-10">
                          <Star className="w-3.5 h-3.5 fill-[#f39c12] text-[#f39c12]" />
                          <span className="text-xs font-bold text-gray-900">{vehicle.rating}</span>
                        </div>

                        <div className="relative w-full h-60 sm:h-64 md:h-72">
                          <Image
                            src={vehicle.image || "/placeholder.svg"}
                            alt={vehicle.name}
                            fill
                            loading="lazy"
                            quality={80}
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            placeholder="empty"
                          />
                        </div>
                      </div>

                      <CardContent className="p-4 md:p-6 flex flex-col flex-grow">
                        <div className="mb-3 md:mb-4">
                          <h3 className="text-base md:text-lg font-bold text-black group-hover:text-[#f39c12] transition-colors">
                            {vehicle.name}
                          </h3>
                          <p className="text-[#f39c12] font-medium text-xs md:text-sm">{vehicle.type}</p>
                        </div>

                        <div className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-3 text-xs md:text-sm text-gray-600 mb-3 md:mb-4 flex-grow">
                          <div className="flex items-center gap-1.5">
                            <Users className="w-4 h-4 text-[#f39c12]" />
                            <span>{vehicle.seats} {t("fleet.seats")}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Cog className="w-4 h-4 text-[#f39c12]" />
                            <span>{vehicle.transmission}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-gray-400">
                            {vehicle.driveType}
                          </div>
                        </div>

                        {/* Always-visible CTA */}
                        <div className="pt-3 md:pt-4 border-t border-gray-100 flex items-center justify-between mt-auto">
                          <span className="text-xs md:text-sm text-gray-500">{t("fleet.viewDetails")}</span>
                          <ArrowRight className="w-4 h-4 text-[#f39c12] group-hover:translate-x-1 transition-transform" />
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle className="text-xl md:text-2xl font-bold">{vehicle.name}</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 md:space-y-6">
                    <div className="relative w-full aspect-[16/10] rounded-lg overflow-hidden">
                      <Image
                        src={vehicle.image || "/placeholder.svg"}
                        alt={vehicle.name}
                        fill
                        quality={85}
                        className={`object-cover ${vehicle.imagePosition || "object-center"}`}
                        sizes="(max-width: 768px) 100vw, 640px"
                        placeholder="empty"
                      />
                    </div>
                    <div>
                      <h4 className="font-semibold text-base md:text-lg mb-2 md:mb-3">{t("fleet.vehicleFeatures")}</h4>
                      <div className="grid grid-cols-2 gap-2 md:gap-3">
                        {vehicle.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-xs md:text-sm text-gray-700">
                            <div className="w-2 h-2 bg-[#f39c12] rounded-full flex-shrink-0" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm md:text-base text-gray-600">
                      <Users className="w-5 h-5 flex-shrink-0" />
                      <span className="font-semibold">{vehicle.seats} {t("fleet.passengerCapacity")}</span>
                    </div>
                    <Button asChild className="w-full bg-[#f39c12] hover:bg-[#e67e22] text-white">
                      <Link href="/booking">{t("fleet.bookThisVehicle")}</Link>
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
