"use client"

import React from "react"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, Star, Award, Gift, Coffee, Moon, Sun, Music, MapPin, Camera } from "lucide-react"

const questions = [
  {
    id: 1,
    question: '¿Quién dijo "te amo" primero?',
    options: ["Tú", "Yo", "Los dos al mismo tiempo"],
    icon: Heart,
  },
  {
    id: 2,
    question: "¿Cuál fue nuestro primer lugar especial juntos?",
    options: ["El parque donde caminamos", "Las ventas de la iglesia", "Tu corazón y el mío"],
    icon: MapPin,
  },
  {
    id: 3,
    question: "¿Quién es más madrugador?",
    options: ["Tú eres el sol de mis mañanas", "Yo soy quien te despierta con besos", "Ambos somos huevoncitos"],
    icon: Sun,
  },
  {
    id: 4,
    question: "¿Qué nos gusta hacer juntos en una noche perfecta?",
    options: ["Ver películas abrazados", "Cocinar juntos algo delicioso", "Ambas"],
    icon: Moon,
  },
  {
    id: 5,
    question: "¿Quién toma más fotos de nosotros?",
    options: ["Tú captures cada momento", "Yo no puedo dejar de fotografiarte", "Ambos somos fotógrafos del amor"],
    icon: Camera,
  },
  {
    id: 6,
    question: "¿Cuál es nuestra canción?",
    options: ["Mariposas", "Cualquiera que suene cuando estás cerca", "El latido de nuestros corazones"],
    icon: Music,
  },
  {
    id: 7,
    question: "¿Qué regalo te gustaría más?",
    options: ["Más tiempo juntos", "Una sorpresa inesperada", "Tu sonrisa cada día"],
    icon: Gift,
  },
  {
    id: 8,
    question: "¿Quién hace el mejor café?",
    options: ["Tú tienes la receta perfecta", "Yo pongo el amor especial", "Sabe mejor cuando lo compartimos"],
    icon: Coffee,
  },
  {
    id: 9,
    question: "¿Quién es más romántico?",
    options: ["Tú con tus detalles únicos", "Yo con mis sorpresas", "Ambos creamos magia juntos"],
    icon: Star,
  },
  {
    id: 10,
    question: "¿Qué es lo mejor de nuestra relación?",
    options: ["Cómo nos complementamos", "Lo mucho que nos reímos", "Que cada día te amo más"],
    icon: Award,
  },
]

export function QuizSection() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<string[]>([])
  const [showResult, setShowResult] = useState(false)

  const handleAnswer = (answer: string) => {
    const newAnswers = [...answers, answer]
    setAnswers(newAnswers)

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setShowResult(true)
    }
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setAnswers([])
    setShowResult(false)
  }

  return (
    <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-purple-50 to-blue-50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-2 sm:mb-4 px-2">
            {"💝 Quiz del Amor 💝"}
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4 leading-relaxed">
            {"Un juego romántico para conocernos aún mejor"}
          </p>
        </div>

        <Card className="shadow-2xl mx-2 sm:mx-0">
          <CardContent className="p-4 sm:p-6 md:p-8">
            {!showResult ? (
              <div className="space-y-6 sm:space-y-8">
                <div className="text-center">
                  <div className="flex justify-center mb-3 sm:mb-4">
                    <div className="bg-gradient-to-r from-purple-400 to-pink-400 rounded-full p-3 sm:p-4">
                      {React.createElement(questions[currentQuestion].icon, {
                        className: "h-6 w-6 sm:h-8 sm:w-8 text-white",
                      })}
                    </div>
                  </div>
                  <div className="text-xs sm:text-sm text-gray-500 mb-2 font-medium">
                    {"Pregunta " + (currentQuestion + 1) + " de " + questions.length}
                  </div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-800 mb-6 sm:mb-8 px-2 leading-tight">
                    {questions[currentQuestion].question}
                  </h3>
                </div>

                <div className="space-y-3 sm:space-y-4">
                  {questions[currentQuestion].options.map((option, index) => (
                    <Button
                      key={index}
                      onClick={() => handleAnswer(option)}
                      variant="outline"
                      className="w-full p-4 sm:p-6 text-left justify-start hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-[1.02] sm:hover:scale-105 border-2 hover:border-primary min-h-[60px] sm:min-h-[70px]"
                    >
                      <span className="text-sm sm:text-base md:text-lg leading-relaxed break-words">
                        {option}
                      </span>
                    </Button>
                  ))}
                </div>

                <div className="w-full bg-gray-200 rounded-full h-2 sm:h-3 mx-2 sm:mx-0">
                  <div
                    className="bg-gradient-to-r from-purple-400 to-pink-400 h-2 sm:h-3 rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                  ></div>
                </div>
                <div className="text-center">
                  <span className="text-xs sm:text-sm text-gray-500 font-medium">
                    {Math.round(((currentQuestion + 1) / questions.length) * 100)}% completado
                  </span>
                </div>
              </div>
            ) : (
              <div className="text-center space-y-6 sm:space-y-8">
                <div className="mx-auto w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-r from-pink-400 to-red-400 rounded-full flex items-center justify-center shadow-lg">
                  <Heart className="h-10 w-10 sm:h-12 sm:w-12 text-white pulse-heart" />
                </div>

                <div className="space-y-4 sm:space-y-6 px-2">
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
                    {"¡Quiz Completado!"}
                  </h3>
                  <div className="bg-gradient-to-r from-yellow-100 to-pink-100 rounded-2xl p-4 sm:p-6 md:p-8 border border-yellow-200 mx-2 sm:mx-0">
                    <p className="text-lg sm:text-xl text-gray-700 font-medium mb-3 sm:mb-4">
                      {"💕 Mensaje Sorpresa 💕"}
                    </p>
                    <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed italic mb-3 sm:mb-4">
                      {"No importa cuáles hayan sido tus respuestas..."}
                    </p>
                    <p className="text-lg sm:text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">
                      {"¡Siempre eres tú mi elección! ✨"}
                    </p>
                  </div>
                  
                  <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-purple-200 mx-2 sm:mx-0">
                    <p className="text-sm sm:text-base text-gray-600 italic leading-relaxed">
                      {"Has completado " + questions.length + " preguntas de amor. Cada respuesta es perfecta porque viene de tu corazón 💖"}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-2 sm:px-0">
                  <Button
                    onClick={resetQuiz}
                    className="bg-primary hover:bg-secondary text-primary-foreground px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base rounded-full transition-all duration-300 hover:scale-105"
                  >
                    {"🎭 Jugar de Nuevo"}
                  </Button>
                  <Button
                    variant="outline"
                    className="border-2 border-purple-300 text-purple-600 hover:bg-purple-50 px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base rounded-full transition-all duration-300 hover:scale-105"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  >
                    {"💕 Volver al Inicio"}
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
