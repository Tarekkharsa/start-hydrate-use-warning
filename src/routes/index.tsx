import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { Hydrate } from '@tanstack/react-start'
import { idle } from '@tanstack/react-start/hydration'

export const Route = createFileRoute('/')({ component: Home })

function Counter() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(count + 1)}>clicked {count}</button>
}

function Home() {
  return (
    <main>
      <h1>Open the console and load this page</h1>
      <Hydrate when={idle()}>
        <Counter />
      </Hydrate>
    </main>
  )
}
