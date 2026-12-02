import { useMemo } from 'react'

export default function useExperience() {
  return useMemo(() => {
    const join = new Date('2026-03-27')
    const now = new Date()
    let months =
      (now.getFullYear() - join.getFullYear()) * 12 +
      (now.getMonth() - join.getMonth())
    if (now.getDate() < join.getDate()) months--
    months = Math.max(0, months)

    if (months < 12) {
      return `${months}+ months`
    }
    const years = Math.floor(months / 12)
    const rem = months % 12
    if (rem === 0) return `${years}+ year${years > 1 ? 's' : ''}`
    return `${years}.${Math.floor((rem / 12) * 10)}+ years`
  }, [])
}
