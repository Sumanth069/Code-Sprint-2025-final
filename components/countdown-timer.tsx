"use client"

import { useEffect, useState } from "react"

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const targetDate = new Date("2025-10-15T09:00:00").getTime()

    const timer = setInterval(() => {
      const now = new Date().getTime()
      const difference = targetDate - now

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        })
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  if (!mounted) {
    return (
      <div className="flex justify-center space-x-4 mb-8">
        <div className="bg-violet-100 rounded-lg p-4 text-center min-w-[80px]">
          <div className="text-2xl font-bold text-violet-600">--</div>
          <div className="text-sm text-violet-600">Days</div>
        </div>
        <div className="bg-violet-100 rounded-lg p-4 text-center min-w-[80px]">
          <div className="text-2xl font-bold text-violet-600">--</div>
          <div className="text-sm text-violet-600">Hours</div>
        </div>
        <div className="bg-violet-100 rounded-lg p-4 text-center min-w-[80px]">
          <div className="text-2xl font-bold text-violet-600">--</div>
          <div className="text-sm text-violet-600">Minutes</div>
        </div>
        <div className="bg-violet-100 rounded-lg p-4 text-center min-w-[80px]">
          <div className="text-2xl font-bold text-violet-600">--</div>
          <div className="text-sm text-violet-600">Seconds</div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex justify-center space-x-4 mb-8">
      <div className="bg-violet-100 rounded-lg p-4 text-center min-w-[80px] hover:scale-105 transition-transform">
        <div className="text-2xl font-bold text-violet-600">{timeLeft.days}</div>
        <div className="text-sm text-violet-600">Days</div>
      </div>
      <div className="bg-violet-100 rounded-lg p-4 text-center min-w-[80px] hover:scale-105 transition-transform">
        <div className="text-2xl font-bold text-violet-600">{timeLeft.hours}</div>
        <div className="text-sm text-violet-600">Hours</div>
      </div>
      <div className="bg-violet-100 rounded-lg p-4 text-center min-w-[80px] hover:scale-105 transition-transform">
        <div className="text-2xl font-bold text-violet-600">{timeLeft.minutes}</div>
        <div className="text-sm text-violet-600">Minutes</div>
      </div>
      <div className="bg-violet-100 rounded-lg p-4 text-center min-w-[80px] hover:scale-105 transition-transform">
        <div className="text-2xl font-bold text-violet-600">{timeLeft.seconds}</div>
        <div className="text-sm text-violet-600">Seconds</div>
      </div>
    </div>
  )
}
