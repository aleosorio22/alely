"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Lock, Unlock, Heart, ImageIcon } from "lucide-react"

export function GallerySection() {
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [showImages, setShowImages] = useState(false)

  const handleUnlock = () => {
    setIsUnlocked(true)
    setTimeout(() => setShowImages(true), 500)
  }

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-yellow-50 to-pink-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">{"📸 Galería Secreta 📸"}</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {"Un baúl de recuerdos lleno de nuestros momentos más preciados"}
          </p>
        </div>

        <div className="flex justify-center">
          <Card className="w-full max-w-2xl">
            <CardContent className="p-12 text-center">
              {!isUnlocked ? (
                <div className="space-y-6">
                  <div className="mx-auto w-24 h-24 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-full flex items-center justify-center shadow-lg">
                    <Lock className="h-12 w-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-800">{"Baúl de Recuerdos"}</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {
                      "Este cofre contiene nuestras fotos más especiales. Haz clic en el candado para desbloquear nuestros recuerdos más hermosos."
                    }
                  </p>
                  <Button
                    onClick={handleUnlock}
                    className="bg-primary hover:bg-secondary text-primary-foreground px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105"
                  >
                    <Unlock className="mr-2 h-5 w-5" />
                    {"Desbloquear Recuerdos"}
                  </Button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="mx-auto w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                    <Heart className="h-12 w-12 text-white pulse-heart" />
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-800">{"¡Desbloqueado! Seccion en desarrollo"}</h3>

                  {showImages ? (
                    <div className="space-y-6 animate-fade-in">
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                          <div
                            key={i}
                            className="aspect-square bg-gradient-to-br from-yellow-200 to-amber-300 rounded-lg flex items-center justify-center shadow-md hover:shadow-lg transition-shadow cursor-pointer"
                          >
                            <div className="text-center">
                              <ImageIcon className="h-8 w-8 text-yellow-700 mx-auto mb-2" />
                              <p className="text-xs text-yellow-800">{"Foto " + i}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                        <p className="text-sm text-gray-700 italic">
                          {'✨ Usa "Subir Algo Nuevo" para agregar más fotos a nuestra galería ✨'}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="animate-spin mx-auto w-8 h-8 border-4 border-yellow-400 border-t-transparent rounded-full"></div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
