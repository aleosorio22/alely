"use client"

import { useEffect, useState } from "react"

interface Petal {
  id: number
  left: number
  animationDuration: number
  size: number
}

export function FallingPetals() {
  const [petals, setPetals] = useState<Petal[]>([])

  useEffect(() => {
    const createPetal = () => ({
      id: Math.random(),
      left: Math.random() * 100,
      animationDuration: Math.random() * 4 + 6,
      size: Math.random() * 15 + 20,
    })

    const initialPetals = Array.from({ length: 25 }, createPetal)
    setPetals(initialPetals)

    const interval = setInterval(() => {
      setPetals((prev) => {
        const newPetals = [...prev]
        if (newPetals.length < 35) {
          newPetals.push(createPetal())
        }
        return newPetals
      })
    }, 1500)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 5 }}>
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="absolute text-yellow-400 opacity-80"
          style={{
            left: `${petal.left}%`,
            top: '-50px',
            fontSize: `${petal.size}px`,
            animationDuration: `${petal.animationDuration}s`,
          }}
        >
          <div className="fall-animation">🌻</div>
        </div>
      ))}
    </div>
  )
}
