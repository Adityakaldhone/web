import { useEffect, useRef, useState } from 'react'

export function useRainAudio() {
  const ctxRef = useRef<AudioContext | null>(null)
  const gainRef = useRef<GainNode | null>(null)
  const sourceRef = useRef<AudioBufferSourceNode | null>(null)
  const [isRaining, setIsRaining] = useState(false)

  const stop = () => {
    try {
      const ctx = ctxRef.current
      const gain = gainRef.current
      if (gain && ctx) {
        gain.gain.setValueAtTime(gain.gain.value, ctx.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.5)
      }
      window.setTimeout(() => {
        try {
          sourceRef.current?.stop()
          sourceRef.current?.disconnect()
        } catch {
          /* ignore */
        }
        sourceRef.current = null
      }, 550)
    } catch {
      /* ignore */
    }
    setIsRaining(false)
  }

  const start = async () => {
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (!AC) return
      ctxRef.current ||= new AC()
      const ctx = ctxRef.current
      if (ctx.state === 'suspended') await ctx.resume()

      if (sourceRef.current) {
        try {
          sourceRef.current.stop()
          sourceRef.current.disconnect()
        } catch {
          /* ignore */
        }
      }

      const sampleRate = ctx.sampleRate
      const length = sampleRate * 10
      const buffer = ctx.createBuffer(2, length, sampleRate)
      const left = buffer.getChannelData(0)
      const right = buffer.getChannelData(1)

      let b0 = 0,
        b1 = 0,
        b2 = 0,
        b3 = 0,
        b4 = 0,
        b5 = 0,
        b6 = 0
      let c0 = 0,
        c1 = 0,
        c2 = 0,
        c3 = 0,
        c4 = 0,
        c5 = 0,
        c6 = 0

      for (let i = 0; i < length; i++) {
        const whiteL = Math.random() * 2 - 1
        b0 = 0.99886 * b0 + whiteL * 0.0555179
        b1 = 0.99332 * b1 + whiteL * 0.0750759
        b2 = 0.969 * b2 + whiteL * 0.153852
        b3 = 0.8665 * b3 + whiteL * 0.3104856
        b4 = 0.55 * b4 + whiteL * 0.5329522
        b5 = -0.7616 * b5 - whiteL * 0.016898
        left[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + whiteL * 0.5362) * 0.075
        b6 = whiteL * 0.115926

        const whiteR = Math.random() * 2 - 1
        c0 = 0.99886 * c0 + whiteR * 0.0555179
        c1 = 0.99332 * c1 + whiteR * 0.0750759
        c2 = 0.969 * c2 + whiteR * 0.153852
        c3 = 0.8665 * c3 + whiteR * 0.3104856
        c4 = 0.55 * c4 + whiteR * 0.5329522
        c5 = -0.7616 * c5 - whiteR * 0.016898
        right[i] = (c0 + c1 + c2 + c3 + c4 + c5 + c6 + whiteR * 0.5362) * 0.075
        c6 = whiteR * 0.115926
      }

      for (let d = 0; d < 1600; d++) {
        const startAt = Math.floor(Math.random() * (length - 4000))
        const pan = Math.random()
        const roll = Math.random()
        let freq: number
        let decay: number
        let amp: number
        let samples: number
        if (roll < 0.25) {
          freq = 600 + Math.random() * 500
          decay = 80 + Math.random() * 60
          amp = 0.05 + Math.random() * 0.04
          samples = Math.floor(sampleRate * 0.03)
        } else if (roll < 0.72) {
          freq = 1200 + Math.random() * 1200
          decay = 180 + Math.random() * 120
          amp = 0.035 + Math.random() * 0.03
          samples = Math.floor(sampleRate * 0.018)
        } else {
          freq = 2400 + Math.random() * 1800
          decay = 350 + Math.random() * 200
          amp = 0.022 + Math.random() * 0.025
          samples = Math.floor(sampleRate * 0.008)
        }
        for (let n = 0; n < samples; n++) {
          const t = n / sampleRate
          const env = Math.exp(-t * decay)
          const f = freq * (1 + 0.25 * Math.exp(-t * 350))
          const sample = Math.sin(2 * Math.PI * f * t) * env * amp
          if (startAt + n < length) {
            left[startAt + n] += sample * (1 - pan)
            right[startAt + n] += sample * pan
          }
        }
      }

      const fade = Math.floor(sampleRate * 0.2)
      for (let i = 0; i < fade; i++) {
        const g = i / fade
        const j = length - fade + i
        left[i] = left[i] * g + left[j] * (1 - g)
        right[i] = right[i] * g + right[j] * (1 - g)
      }

      const source = ctx.createBufferSource()
      source.buffer = buffer
      source.loop = true
      sourceRef.current = source

      const hp = ctx.createBiquadFilter()
      hp.type = 'highpass'
      hp.frequency.setValueAtTime(360, ctx.currentTime)

      const peak = ctx.createBiquadFilter()
      peak.type = 'peaking'
      peak.frequency.setValueAtTime(1800, ctx.currentTime)
      peak.Q.setValueAtTime(1, ctx.currentTime)
      peak.gain.setValueAtTime(3, ctx.currentTime)

      const lp = ctx.createBiquadFilter()
      lp.type = 'lowpass'
      lp.frequency.setValueAtTime(3800, ctx.currentTime)
      lp.Q.setValueAtTime(0.7, ctx.currentTime)

      const gain = ctx.createGain()
      gain.gain.setValueAtTime(0.0001, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.42, ctx.currentTime + 0.6)
      gainRef.current = gain

      source.connect(hp)
      hp.connect(peak)
      peak.connect(lp)
      lp.connect(gain)
      gain.connect(ctx.destination)
      source.start(0)
      setIsRaining(true)
    } catch {
      setIsRaining(false)
    }
  }

  useEffect(() => {
    return () => {
      try {
        sourceRef.current?.stop()
      } catch {
        /* ignore */
      }
      try {
        ctxRef.current?.close()
      } catch {
        /* ignore */
      }
    }
  }, [])

  return {
    isRaining,
    toggleRain: () => {
      if (isRaining) stop()
      else void start()
    },
  }
}
