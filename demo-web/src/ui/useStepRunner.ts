import { useCallback, useRef, useState } from 'react'
import type { StepState } from './kit'

interface StepInput {
  label: string
  ms: number
}

// 逐步推进"运行中→完成"的步骤链，返回可视化状态与启动函数
export function useStepRunner(): {
  steps: StepState[]
  running: boolean
  done: boolean
  run: (input: StepInput[], onFinish?: () => void) => void
  reset: () => void
} {
  const [steps, setSteps] = useState<StepState[]>([])
  const [running, setRunning] = useState(false)
  const [done, setDone] = useState(false)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  const reset = useCallback(() => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    setSteps([])
    setRunning(false)
    setDone(false)
  }, [])

  const run = useCallback((input: StepInput[], onFinish?: () => void) => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    setDone(false)
    setRunning(true)
    setSteps(input.map((s, i) => ({ label: s.label, status: i === 0 ? 'running' : 'pending' })))

    let elapsed = 0
    input.forEach((s, i) => {
      elapsed += s.ms
      timers.current.push(
        setTimeout(() => {
          setSteps((prev) =>
            prev.map((p, j) => {
              if (j === i) return { ...p, status: 'done' }
              if (j === i + 1) return { ...p, status: 'running' }
              return p
            })
          )
          if (i === input.length - 1) {
            setRunning(false)
            setDone(true)
            onFinish?.()
          }
        }, elapsed)
      )
    })
  }, [])

  return { steps, running, done, run, reset }
}
