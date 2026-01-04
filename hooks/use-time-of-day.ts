import { useState, useEffect } from 'react'

export type TimeOfDay = 'dawn' | 'day' | 'dusk' | 'night'

export function useTimeOfDay(): TimeOfDay {
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>('day')

  useEffect(() => {
    const updateTimeOfDay = () => {
      const hour = new Date().getHours()
      if (hour >= 5 && hour < 9) setTimeOfDay('dawn')
      else if (hour >= 9 && hour < 17) setTimeOfDay('day')
      else if (hour >= 17 && hour < 21) setTimeOfDay('dusk')
      else setTimeOfDay('night')
    }

    updateTimeOfDay()
    const interval = setInterval(updateTimeOfDay, 60000) // Update every minute

    return () => clearInterval(interval)
  }, [])

  return timeOfDay
}
