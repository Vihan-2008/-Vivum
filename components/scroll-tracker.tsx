"use client"

import { useEffect, useState } from "react"

export function ScrollTracker() {
  const [scrollY, setScrollY] = useState(0)
  const [pawPrints, setPawPrints] = useState<Array<{ id: number; x: number; y: number; rotation: number }>>([])

  useEffect(() => {
    let pawPrintId = 0

    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setScrollY(currentScrollY)

      // Add paw prints as user scrolls
      if (Math.abs(currentScrollY - scrollY) > 50) {
        const newPawPrint = {
          id: pawPrintId++,
          x: 50 + Math.random() * 100, // Random position across screen
          y: currentScrollY + window.innerHeight / 2,
          rotation: Math.random() * 360,
        }

        setPawPrints((prev) => {
          const updated = [...prev, newPawPrint]
          // Keep only last 20 paw prints for performance
          return updated.slice(-20)
        })

        // Remove paw print after animation
        setTimeout(() => {
          setPawPrints((prev) => prev.filter((print) => print.id !== newPawPrint.id))
        }, 3000)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [scrollY])

  return (
    <div className="fixed inset-0 pointer-events-none z-10">
      {pawPrints.map((print) => (
        <div
          key={print.id}
          className="absolute w-8 h-8 animate-paw-print-appear"
          style={{
            left: `${print.x}px`,
            top: `${print.y}px`,
            transform: `rotate(${print.rotation}deg)`,
          }}
        >
          <div className="w-full h-full bg-vivum-tan/40 rounded-full relative">
            {/* Paw pad */}
            <div className="absolute top-1 left-1/2 transform -translate-x-1/2 w-3 h-2 bg-vivum-darkBrown/60 rounded-full"></div>
            {/* Toes */}
            <div className="absolute top-3 left-1 w-1 h-1 bg-vivum-darkBrown/60 rounded-full"></div>
            <div className="absolute top-3 left-3 w-1 h-1 bg-vivum-darkBrown/60 rounded-full"></div>
            <div className="absolute top-3 right-3 w-1 h-1 bg-vivum-darkBrown/60 rounded-full"></div>
            <div className="absolute top-3 right-1 w-1 h-1 bg-vivum-darkBrown/60 rounded-full"></div>
          </div>
        </div>
      ))}
    </div>
  )
}
