"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, MailOpen, Lock, Heart, Calendar } from "lucide-react"

const letters = [
  {
    id: 1,
    title: "Carta de Amor #1",
    preview: "Mi amor, desde el primer día que te vi...",
    content:
      "En proceso...",
    isLocked: false,
    date: "Disponible ahora",
  },
  {
    id: 2,
    title: "Recuerdos Especiales",
    preview: "Recuerdo ese día cuando...",
    content:
      "En proceso...",
    isLocked: false,
    date: "Disponible ahora",
  },
  {
    id: 3,
    title: "Promesas del Futuro",
    preview: "Esta carta se abrirá en nuestro aniversario...",
    content: "Esta carta contiene todas mis promesas para nuestro futuro juntos...",
    isLocked: true,
    date: "Se abre en nuestro aniversario",
  },
  {
    id: 4,
    title: "Carta Sorpresa",
    preview: "Una sorpresa especial te espera...",
    content: "Una sorpresa muy especial te está esperando...",
    isLocked: true,
    date: "Se abre el 14 de febrero",
  },
]

export function LettersSection() {
  const [openLetter, setOpenLetter] = useState<number | null>(null)

  const handleOpenLetter = (letterId: number) => {
    const letter = letters.find((l) => l.id === letterId)
    if (letter && !letter.isLocked) {
      setOpenLetter(letterId)
    }
  }

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-blue-50 to-indigo-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">{"💌 Cartas Interactivas 💌"}</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {"Sobres llenos de amor que guardan mis sentimientos más profundos"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {letters.map((letter) => (
            <Card
              key={letter.id}
              className={`cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-105 ${
                letter.isLocked ? "opacity-75" : ""
              }`}
              onClick={() => handleOpenLetter(letter.id)}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div
                      className={`p-2 rounded-full ${
                        letter.isLocked
                          ? "bg-gray-100 text-gray-400"
                          : openLetter === letter.id
                            ? "bg-green-100 text-green-600"
                            : "bg-blue-100 text-blue-600"
                      }`}
                    >
                      {letter.isLocked ? (
                        <Lock className="h-5 w-5" />
                      ) : openLetter === letter.id ? (
                        <MailOpen className="h-5 w-5" />
                      ) : (
                        <Mail className="h-5 w-5" />
                      )}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800">{letter.title}</h3>
                  </div>
                  {letter.isLocked && <Lock className="h-4 w-4 text-gray-400" />}
                </div>

                <div className="space-y-3">
                  <p className="text-gray-600 italic">{letter.preview}</p>

                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <Calendar className="h-4 w-4" />
                    <span>{letter.date}</span>
                  </div>

                  {openLetter === letter.id && !letter.isLocked && (
                    <div className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200 animate-fade-in">
                      <p className="text-gray-700 leading-relaxed">{letter.content}</p>
                      <div className="mt-3 flex justify-center">
                        <Heart className="h-5 w-5 text-red-500 pulse-heart" />
                      </div>
                    </div>
                  )}

                  {letter.isLocked && (
                    <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <p className="text-sm text-gray-500 text-center">
                        {"🔒 Esta carta se abrirá en una fecha especial 🔒"}
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-yellow-200 max-w-2xl mx-auto">
            <p className="text-gray-700 italic">
              {'✨ Usa "Crear Carta" para escribir nuevas cartas de amor que se agreguen a esta colección ✨'}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
