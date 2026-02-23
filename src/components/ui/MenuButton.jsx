import { useState } from 'react'
import { MoreVertIcon } from './Icons'

export default function MenuButton({ _forceState, style, ...props }) {
  const [hovered, setHovered] = useState(false)

  const state = _forceState || (hovered ? 'hover' : 'default')

  const color = state === 'hover' ? 'var(--color-grey-800)' : 'var(--color-grey-600)'

  return (
    <button
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 24,
        height: 24,
        padding: 0,
        border: 'none',
        background: 'transparent',
        cursor: 'pointer',
        color,
        ...style,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      {...props}
    >
      <MoreVertIcon color={color} />
    </button>
  )
}
