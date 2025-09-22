"use client"

import { useState, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Play, Pause, Music, Heart, Volume2 } from "lucide-react"

export function MusicSection() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [showPlayer, setShowPlayer] = useState(false)
  const playerRef = useRef<HTMLIFrameElement>(null)

  const togglePlay = () => {
    if (!showPlayer) {
      setShowPlayer(true)
      setIsPlaying(true)
    } else {
      setIsPlaying(!isPlaying)
      // Enviar mensaje al iframe para controlar la reproducción
      if (playerRef.current) {
        const command = isPlaying ? 'pauseVideo' : 'playVideo'
        playerRef.current.contentWindow?.postMessage(
          `{"event":"command","func":"${command}","args":""}`,
          '*'
        )
      }
    }
  }

  return (
    <section className="py-12 sm:py-16 md:py-20 px-3 sm:px-4 md:px-6 bg-gradient-to-b from-pink-50 to-purple-50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-2 sm:mb-4">
            {"🎵 Nuestra Canción 🎵"}
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-2 leading-relaxed">
            {"La melodía que nos representa, la banda sonora de nuestro amor"}
          </p>
        </div>

        <Card className="overflow-hidden shadow-2xl mx-2 sm:mx-0">
          <CardContent className="p-0">
            <div className="bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400 p-4 sm:p-6 md:p-8 text-white text-center">
              <div className="mb-4 sm:mb-6">
                <div className="mx-auto w-16 h-16 sm:w-20 sm:h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <Music className="h-8 w-8 sm:h-10 sm:w-10" />
                </div>
              </div>
              
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-1 sm:mb-2">
                {"Nuestra Canción Especial"}
              </h3>
              <p className="text-white/90 mb-4 sm:mb-6 text-sm sm:text-base">
                {"La canción que siempre nos recuerda a nosotros"}
              </p>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-3 sm:p-4 md:p-6 mb-4 sm:mb-6">
                <div className="flex items-center justify-center space-x-4 mb-4">
                  <Button
                    onClick={togglePlay}
                    className="bg-white/20 hover:bg-white/30 text-white border-white/30 w-12 h-12 sm:w-16 sm:h-16 rounded-full transition-all duration-300 hover:scale-105"
                  >
                    {isPlaying ? (
                      <Pause className="h-6 w-6 sm:h-8 sm:w-8" />
                    ) : (
                      <Play className="h-6 w-6 sm:h-8 sm:w-8 ml-0.5 sm:ml-1" />
                    )}
                  </Button>
                  <Volume2 className="h-5 w-5 sm:h-6 sm:w-6 text-white/70" />
                </div>

                {showPlayer && (
                  <div className="mt-4 mb-4">
                    <div className="relative w-full h-0 pb-[56.25%] sm:pb-[25%] rounded-lg overflow-hidden bg-black/20">
                      <iframe
                        ref={playerRef}
                        className="absolute top-0 left-0 w-full h-full"
                        src="https://www.youtube.com/embed/PdiD3yqK0fY?enablejsapi=1&autoplay=1&controls=1&modestbranding=1&rel=0&fs=0&disablekb=1"
                        title="Nuestra Canción Especial🦋"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        style={{ 
                          height: showPlayer ? '120px' : '0px',
                          minHeight: showPlayer ? '120px' : '0px'
                        }}
                      />
                    </div>
                  </div>
                )}

                {!showPlayer && (
                  <div className="space-y-2">
                    <div className="text-xs sm:text-sm text-white/80 mb-2">
                      {"Toca el botón para reproducir nuestra canción"}
                    </div>
                  </div>
                )}
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 sm:p-4">
                <p className="text-xs sm:text-sm text-white/90 italic leading-relaxed">
                  {'🎶 "te esperare, lo hare porque me obliga el corazon, no morire sin antes abrazarte, no lo hare, ha sido tanto tiempo y sigo en el intento, de dominar las mariposas que dejaste con tus besos." 🎶'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center mt-6 sm:mt-8">
          <div className="inline-flex items-center space-x-2 bg-white rounded-full px-4 py-2 sm:px-6 sm:py-3 shadow-lg mx-2">
            <Heart className="h-4 w-4 sm:h-5 sm:w-5 text-red-500 pulse-heart" />
            <span className="text-gray-700 text-sm sm:text-base">
              {isPlaying ? "Reproduciendo desde el corazón" : "Esperando reproducir desde el corazón"}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
