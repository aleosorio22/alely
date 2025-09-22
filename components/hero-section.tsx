"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Heart } from "lucide-react"

interface Sunflower {
  id: number
  left: number
  animationDuration: number
  size: number
  delay: number
}

export function HeroSection() {
  const [showContent, setShowContent] = useState(false)
  const [sunflowers, setSunflowers] = useState<Sunflower[]>([])
  const [showSunflowers, setShowSunflowers] = useState(false)

  const triggerSunflowers = () => {
    setShowSunflowers(true)
    const createSunflower = (): Sunflower => ({
      id: Math.random(),
      left: Math.random() * 100,
      animationDuration: Math.random() * 3 + 4,
      size: Math.random() * 20 + 25,
      delay: Math.random() * 2,
    })

    const newSunflowers = Array.from({ length: 25 }, createSunflower)
    setSunflowers(newSunflowers)

    // Limpiar girasoles después de 10 segundos
    setTimeout(() => {
      setShowSunflowers(false)
      setSunflowers([])
    }, 10000)
  }

  return (
    <section className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-yellow-50 to-amber-50 py-8 sm:py-12">
      <div className="text-center space-y-6 sm:space-y-8 px-4 sm:px-6 max-w-6xl mx-auto relative z-20 w-full">
        <div className="space-y-4 sm:space-y-6">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-yellow-600 mb-4 sm:mb-6 drop-shadow-lg">🌻</h1>
          <div className="text-center">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mx-auto leading-tight px-2 sm:px-4">
              <span className="bg-white/80 px-2 py-1 sm:px-4 sm:py-2 rounded-lg shadow-md inline-block backdrop-blur-sm border border-yellow-200 mb-2 sm:mb-0">
                {"Hoy es 21 de septiembre"}
              </span>
              <br className="block sm:hidden" />
              <span className="hidden sm:inline"> </span>
              <span className="bg-white/80 px-2 py-1 sm:px-4 sm:py-2 rounded-lg shadow-md inline-block backdrop-blur-sm border border-yellow-200">
                {"y te regalo un mundo"}
              </span>
            </h2>
          </div>
        </div>

        <div className="space-y-4 sm:space-y-6">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed font-medium text-center">
              {"Porque a algunas les dieron flores, pero a ti;"}
              <br className="hidden sm:block" />
              <span className="block sm:inline"> {" un lugar especial donde viven nuestros recuerdos más hermosos."}</span>
            </p>
          </div>

          <Button
            onClick={() => {
              setShowContent(true)
              triggerSunflowers()
            }}
            className="bg-primary hover:bg-secondary text-primary-foreground px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <Heart className="mr-2 h-4 w-4 sm:h-5 sm:w-5 pulse-heart" />
            {"Entrar a nuestra historia"}
          </Button>
        </div>

        {showContent && (
          <div className="mt-6 sm:mt-8 md:mt-12 animate-fade-in">
            <div className="bg-white/90 backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6 shadow-xl border border-yellow-300 max-w-4xl mx-auto">
              <p className="text-xs sm:text-sm md:text-base lg:text-lg text-gray-700 italic leading-relaxed text-center">
                {
                  '✨ "Cada pétalo que cae es un momento que hemos vivido juntos, cada flor que florece es una promesa de los momentos que están por venir" ✨'
                }
              </p>
            </div>
          </div>
        )}

        {/* Girasoles cayendo */}
        {showSunflowers && (
          <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 100 }}>
            {sunflowers.map((sunflower) => (
              <div
                key={sunflower.id}
                className="absolute text-yellow-500 opacity-90"
                style={{
                  left: `${sunflower.left}%`,
                  top: '-60px',
                  fontSize: `${sunflower.size}px`,
                  animationDelay: `${sunflower.delay}s`,
                  animationDuration: `${sunflower.animationDuration}s`,
                }}
              >
                <div className="sunflower-fall">🌻</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
