import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'

// The control: the same page without <Hydrate>.
export const Route = createFileRoute('/plain')({ component: Plain })

function Plain() {
  const [count, setCount] = useState(0)
  return (
    <main>
      <h1>No deferred hydration here</h1>
      <button onClick={() => setCount(count + 1)}>clicked {count}</button>
    </main>
  )
}
