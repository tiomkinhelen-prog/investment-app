import { useState } from 'react'

const colorConfigs = {
  blue: {
    default: { color: 'var(--color-blue-500)', weight: 'var(--font-weight-semibold)' },
    hover: { color: 'var(--color-blue-400)', weight: 'var(--font-weight-semibold)' },
    selected: { color: 'var(--color-blue-500)', weight: 'var(--font-weight-semibold)' },
  },
  green: {
    default: { color: 'var(--color-green-600)', weight: 'var(--font-weight-medium)' },
    hover: { color: 'var(--color-green-500)', weight: 'var(--font-weight-medium)' },
    selected: { color: 'var(--color-green-600)', weight: 'var(--font-weight-medium)' },
  },
  red: {
    default: { color: 'var(--color-red-500)', weight: 'var(--font-weight-medium)' },
    hover: { color: 'var(--color-red-400)', weight: 'var(--font-weight-medium)' },
    selected: { color: 'var(--color-red-500)', weight: 'var(--font-weight-medium)' },
  },
  grey: {
    default: { color: 'var(--color-grey-800)', weight: 'var(--font-weight-medium)' },
    hover: { color: 'var(--color-grey-700)', weight: 'var(--font-weight-medium)' },
    selected: { color: 'var(--color-grey-800)', weight: 'var(--font-weight-medium)' },
  },
}

const disabledTokens = {
  color: 'var(--color-grey-600)',
  weight: 'var(--font-weight-medium)',
}

export default function TextButton({
  children,
  variant = 'blue',
  disabled = false,
  iconLeft,
  _forceState,
  style,
  ...props
}) {
  const [hovered, setHovered] = useState(false)

  const config = colorConfigs[variant] || colorConfigs.blue

  let state = 'default'
  if (_forceState) {
    state = _forceState
  } else if (disabled) {
    state = 'disabled'
  } else if (hovered) {
    state = 'hover'
  }

  const tokens = state === 'disabled' ? disabledTokens : (config[state] || config.default)

  const btnStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
    padding: '0 4px',
    fontFamily: 'var(--font-family)',
    fontWeight: tokens.weight,
    fontSize: 'var(--font-size-body-s)',
    lineHeight: 'var(--line-height-body-s)',
    color: tokens.color,
    backgroundColor: disabled ? 'var(--color-grey-300)' : 'transparent',
    borderRadius: disabled ? 2 : 0,
    border: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    whiteSpace: 'nowrap',
    transition: 'color 0.15s',
    ...style,
  }

  return (
    <button
      style={btnStyle}
      disabled={disabled}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      {...props}
    >
      {iconLeft}
      <span>{children}</span>
    </button>
  )
}
