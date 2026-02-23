import { useState } from 'react'

const variantConfigs = {
  default: {
    default: { bg: 'var(--color-green-600)', border: 'var(--color-green-600)' },
    hover: { bg: 'var(--color-green-500)', border: 'var(--color-green-500)' },
    focus: { bg: 'var(--color-green-600)', border: 'var(--color-green-700)' },
  },
  outline: {
    default: { bg: 'transparent', border: 'var(--color-green-600)' },
    hover: { bg: 'var(--color-green-50)', border: 'var(--color-green-500)' },
    focus: { bg: 'var(--color-green-50)', border: 'var(--color-green-700)' },
  },
  transparent: {
    default: { bg: 'transparent', border: 'transparent' },
    hover: { bg: 'var(--color-green-50)', border: 'transparent' },
    focus: { bg: 'transparent', border: 'var(--color-green-700)' },
  },
  error: {
    default: { bg: 'var(--color-red-500)', border: 'var(--color-red-500)' },
    hover: { bg: 'var(--color-red-400)', border: 'var(--color-red-400)' },
    focus: { bg: 'var(--color-red-500)', border: 'var(--color-red-700)' },
  },
  errorOutline: {
    default: { bg: 'transparent', border: 'var(--color-red-500)' },
    hover: { bg: 'var(--color-red-50)', border: 'var(--color-red-400)' },
    focus: { bg: 'var(--color-red-50)', border: 'var(--color-red-700)' },
  },
}

const disabledTokens = {
  bg: 'var(--color-grey-300)',
  border: 'var(--color-grey-200)',
}

/* Icon color: white for filled variants, green for outline/transparent, red for error outline */
function getIconColor(variant, state) {
  if (state === 'disabled') return 'var(--color-grey-600)'
  if (variant === 'default' || variant === 'error') return 'var(--color-grey-50)'
  if (variant === 'outline') return 'var(--color-green-600)'
  if (variant === 'transparent') return 'var(--color-grey-700)'
  if (variant === 'errorOutline') return 'var(--color-red-500)'
  return 'var(--color-grey-700)'
}

export default function IconButton({
  icon,
  variant = 'default',
  disabled = false,
  _forceState,
  style,
  ...props
}) {
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)

  const config = variantConfigs[variant] || variantConfigs.default

  let state = 'default'
  if (_forceState) {
    state = _forceState
  } else if (disabled) {
    state = 'disabled'
  } else if (focused) {
    state = 'focus'
  } else if (hovered) {
    state = 'hover'
  }

  const tokens = state === 'disabled' ? disabledTokens : (config[state] || config.default)

  const btnStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 36,
    height: 36,
    backgroundColor: tokens.bg,
    border: `1px solid ${tokens.border}`,
    borderRadius: 'var(--radius-sm)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    boxSizing: 'border-box',
    padding: 0,
    color: getIconColor(variant, state),
    transition: 'background-color 0.15s, border-color 0.15s',
    ...style,
  }

  return (
    <button
      style={btnStyle}
      disabled={disabled}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      {...props}
    >
      {icon}
    </button>
  )
}
