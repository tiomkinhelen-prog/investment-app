import { useState } from 'react'

export default function GenAiButton({
  children,
  icon,
  _forceState,
  style,
  ...props
}) {
  const [hovered, setHovered] = useState(false)

  const state = _forceState || (hovered ? 'hover' : 'default')

  const btnStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 42,
    padding: '8px 14px',
    background: state === 'hover'
      ? 'linear-gradient(105deg, var(--color-green-500) 0%, var(--color-green-400) 100%)'
      : 'linear-gradient(105deg, var(--color-green-600) 0%, var(--color-green-500) 100%)',
    border: 'none',
    borderRadius: 'var(--radius-sm)',
    color: 'var(--color-grey-50)',
    fontFamily: 'var(--font-family)',
    fontWeight: 'var(--font-weight-semibold)',
    fontSize: 'var(--font-size-body-m)',
    lineHeight: 'var(--line-height-body-m)',
    cursor: 'pointer',
    boxSizing: 'border-box',
    whiteSpace: 'nowrap',
    transition: 'background 0.15s',
    ...style,
  }

  return (
    <button
      style={btnStyle}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      {...props}
    >
      {icon}
      {children}
    </button>
  )
}
