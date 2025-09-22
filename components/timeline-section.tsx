"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Star, Coffee, Camera } from "lucide-react"

const timelineEvents = [
  {
    id: 1,
    date: "2021",
    title: "Nos conocimos",
    description: "Ese año mágico cuando nuestros caminos se empezaron a cruzar por primera vez",
    icon: Heart,
    color: "bg-pink-100 text-pink-600",
  },
  {
    id: 2,
    date: "2022",
    title: "Nuestro año",
    description: "Musica, risas nerviosas y la certeza de que algo especial estaba comenzando, todo disfrazada de una amistad.",
    icon: Heart,
    color: "bg-amber-100 text-amber-600",
  },
  {
    id: 3,
    date: "2023",
    title: 'Primer "Beso"',
    description: "Un momento robado, lleno de mariposas y promesas silenciosas de lo que vendría después",
    icon: Star,
    color: "bg-yellow-100 text-yellow-600",
  },
  {
    id: 4,
    date: "2024",
    title: "El año duro",
    description: "Un período de desafíos y crecimiento, donde cada obstáculo nos hizo más fuertes. Nos dimos cuenta que nuestro amor es mas fuerte que todo",
    icon: Camera,
    color: "bg-blue-100 text-blue-600",
  },
  {
    id: 5,
    date: "2025",
    title: "Amor puro",
    description: "Un período de amor incondicional, donde cada día juntos es un nuevo capítulo de nuestra historia.",
    icon: Camera,
    color: "bg-blue-100 text-blue-600",
  },
]

export function TimelineSection() {
  const [selectedEvent, setSelectedEvent] = useState<number | null>(null)

  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-amber-50 to-yellow-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4 px-4">{"💕 Nuestra Historia 💕"}</h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4 leading-relaxed">
            {"Cada momento contigo ha sido un regalo, cada recuerdo una joya preciosa en el cofre de nuestro amor"}
          </p>
        </div>

        <div className="relative">
          {/* Timeline line - responsive */}
          <div className="absolute left-4 sm:left-1/2 sm:transform sm:-translate-x-1/2 h-full w-1 bg-gradient-to-b from-yellow-300 to-amber-400 rounded-full"></div>

          <div className="space-y-8 sm:space-y-12">
            {timelineEvents.map((event, index) => (
              <div
                key={event.id}
                className={`flex items-start relative ${
                  // En desktop: alternating layout, en móvil: siempre izquierda
                  "sm:items-center"
                } ${index % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"}`}
              >
                {/* Timeline dot - responsive positioning */}
                <div className="absolute left-4 sm:left-1/2 sm:transform sm:-translate-x-1/2 w-4 h-4 sm:w-6 sm:h-6 bg-yellow-400 rounded-full border-2 sm:border-4 border-white shadow-lg z-10 top-6 sm:top-auto"></div>

                {/* Content card - responsive layout */}
                <div className={`w-full ml-12 sm:ml-0 sm:w-5/12 ${
                  index % 2 === 0 ? "sm:pr-8" : "sm:pl-8"
                }`}>
                  <Card
                    className={`timeline-card cursor-pointer transition-all duration-300 hover:shadow-xl ${
                      selectedEvent === event.id ? "ring-2 ring-yellow-400 shadow-xl" : ""
                    }`}
                    onClick={() => setSelectedEvent(selectedEvent === event.id ? null : event.id)}
                  >
                    <CardContent className="p-4 sm:p-6">
                      <div className="flex items-center gap-2 sm:gap-3 mb-3">
                        <div className={`p-1.5 sm:p-2 rounded-full ${event.color}`}>
                          <event.icon className="h-4 w-4 sm:h-5 sm:w-5" />
                        </div>
                        <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 text-xs sm:text-sm">
                          {event.date}
                        </Badge>
                      </div>
                      <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 leading-tight">{event.title}</h3>
                      <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{event.description}</p>

                      {selectedEvent === event.id && (
                        <div className="mt-3 sm:mt-4 p-3 sm:p-4 bg-yellow-50 rounded-lg border border-yellow-200 animate-fade-in">
                          <p className="text-xs sm:text-sm text-gray-700 italic">
                            {
                              '✨ Haz clic en "Actualizar Historia" para agregar más detalles a este momento especial ✨'
                            }
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>

                {/* Spacer for desktop alternating layout */}
                <div className="hidden sm:block sm:w-5/12"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
