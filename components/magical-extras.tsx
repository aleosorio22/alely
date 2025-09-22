"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, Star, Plus, Eye, Edit, Construction } from "lucide-react"

export function MagicalExtras() {
  const [floatingHearts, setFloatingHearts] = useState<Array<{ id: number; left: number; delay: number }>>([])

  useEffect(() => {
    const hearts = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 2,
    }))
    setFloatingHearts(hearts)
  }, [])

  const actionButtons = [
    { icon: Plus, label: "Actualizar Historia", status: "construction" },
    { icon: Plus, label: "Subir Algo Nuevo", status: "construction" },
    { icon: Eye, label: "Ver Cartas", status: "construction" },
    { icon: Edit, label: "Crear Carta", status: "construction" },
  ]

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-indigo-50 to-purple-100 relative overflow-hidden">
      {/* Floating hearts */}
      <div className="absolute inset-0 pointer-events-none">
        {floatingHearts.map((heart) => (
          <div
            key={heart.id}
            className="absolute text-pink-400 opacity-60 float-animation"
            style={{
              left: `${heart.left}%`,
              animationDelay: `${heart.delay}s`,
              fontSize: "24px",
            }}
          >
            💖
          </div>
        ))}
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">{"✨ Extras Mágicos ✨"}</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {"Herramientas especiales para seguir construyendo nuestra historia de amor"}
          </p>
        </div>

        {/* Action buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {actionButtons.map((button, index) => (
            <Card key={index} className="hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6 text-center">
                <div className="mb-4">
                  <div className="mx-auto w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                    <button.icon className="h-8 w-8 text-white" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">{button.label}</h3>
                <Button variant="outline" className="w-full bg-transparent" disabled={button.status === "construction"}>
                  {button.status === "construction" ? (
                    <>
                      <Construction className="mr-2 h-4 w-4" />
                      {"EN CONSTRUCCIÓN"}
                    </>
                  ) : (
                    button.label
                  )}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Constellation */}
        <div className="text-center">
          <Card className="bg-gradient-to-br from-indigo-900 to-purple-900 text-white overflow-hidden">
            <CardContent className="p-12 relative">
              <div className="absolute inset-0">
                {Array.from({ length: 20 }).map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-1 bg-white rounded-full twinkle"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 2}s`,
                    }}
                  ></div>
                ))}
              </div>

              <div className="relative z-10 space-y-6">
                <h3 className="text-3xl font-bold mb-4">{"🌟 Nuestra Constelación 🌟"}</h3>
                <p className="text-xl text-purple-100 mb-8">
                  {"En el cielo infinito del amor, nuestras iniciales brillan eternamente"}
                </p>

                <div className="flex justify-center items-center space-x-8 text-6xl font-bold">
                  <span className="text-yellow-300 twinkle">{"R"}</span>
                  <Heart className="h-12 w-12 text-pink-400 pulse-heart" />
                  <span className="text-yellow-300 twinkle">{"A"}</span>
                </div>

                <p className="text-purple-200 italic text-lg">{"Juntos por siempre, brillando en la eternidad ✨"}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Final message */}
        <div className="text-center mt-16">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-yellow-200 max-w-3xl mx-auto">
            <h4 className="text-2xl font-bold text-gray-800 mb-4">{"💕 Con Todo Mi Amor 💕"}</h4>
            <p className="text-lg text-gray-700 leading-relaxed italic">
              {
                "Esta página web es mi regalo para ti en este 21 de septiembre. Cada sección, cada animación, cada palabra ha sido creada pensando en nosotros y en todo lo que hemos vivido juntos. Espero que cada vez que la visites, recuerdes lo mucho que te amo y lo especial que eres para mí."
              }
            </p>
            <div className="mt-6 flex justify-center space-x-2">
              <Heart className="h-6 w-6 text-red-500 pulse-heart" />
              <Star className="h-6 w-6 text-yellow-500 twinkle" />
              <Heart className="h-6 w-6 text-pink-500 pulse-heart" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
