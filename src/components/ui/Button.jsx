import { useState } from 'react'

/* Figma variant → token mapping for all button types and states */
const variants = {
  default: {
    default: { bg: 'var(--color-green-600)', border: 'var(--color-green-600)', color: 'var(--color-grey-50)' },
    hover: { bg: 'var(--color-green-500)', border: 'var(--color-green-500)', color: 'var(--color-grey-50)' },
    focus: { bg: 'var(--color-green-600)', border: 'var(--color-green-700)', color: 'var(--color-grey-50)' },
  },
  outline: {
    default: { bg: 'transparent', border: 'var(--color-green-600)', color: 'var(--color-green-600)' },
    hover: { bg: 'var(--color-green-50)', border: 'var(--color-green-500)', color: 'var(--color-green-700)' },
    focus: { bg: 'var(--color-green-50)', border: 'var(--color-green-700)', color: 'var(--color-green-700)' },
  },
  transparent: {
    default: { bg: 'transparent', border: 'transparent', color: 'var(--color-grey-700)' },
    hover: { bg: 'var(--color-green-50)', border: 'transparent', color: 'var(--color-grey-800)' },
    focus: { bg: 'transparent', border: 'var(--color-grey-800)', color: 'var(--color-grey-800)' },
  },
  red: {
    default: { bg: 'var(--color-red-500)', border: 'var(--color-red-500)', color: 'var(--color-grey-50)' },
    hover: { bg: 'var(--color-red-400)', border: 'var(--color-red-400)', color: 'var(--color-grey-50)' },
    focus: { bg: 'var(--color-red-500)', border: 'var(--color-red-700)', color: 'var(--color-grey-50)' },
  },
  redOutline: {
    default: { bg: 'transparent', border: 'var(--color-red-500)', color: 'var(--color-red-500)' },
    hover: { bg: 'var(--color-red-50)', border: 'var(--color-red-400)', color: 'var(--color-red-500)' },
    focus: { bg: 'var(--color-red-50)', border: 'var(--color-red-700)', color: 'var(--color-red-500)' },
  },
  blue: {
    default: { bg: 'var(--color-blue-500)', border: 'var(--color-blue-500)', color: 'var(--color-grey-50)' },
    hover: { bg: 'var(--color-blue-400)', border: 'var(--color-blue-400)', color: 'var(--color-grey-50)' },
    focus: { bg: 'var(--color-blue-500)', border: 'var(--color-blue-700)', color: 'var(--color-grey-50)' },
  },
  blueOutline: {
    default: { bg: 'transparent', border: 'var(--color-blue-500)', color: 'var(--color-blue-500)' },
    hover: { bg: 'var(--color-blue-50)', border: 'var(--color-blue-400)', color: 'var(--color-blue-500)' },
    focus: { bg: 'var(--color-blue-50)', border: 'var(--color-blue-700)', color: 'var(--color-blue-500)' },
  },
}

const disabledTokens = {
  bg: 'var(--color-grey-200)',
  border: 'var(--color-grey-200)',
  color: 'var(--color-grey-600)',
}

/* Backward compat for old variant names used by existing pages */
const variantAliases = {
  primary: 'default',
  secondary: 'blue',
  danger: 'red',
  warning: 'default',
  ghost: 'transparent',
}

const sizes = {
  lg: { height: 42, padding: '8px 14px', fontSize: 'var(--font-size-body-m)', lineHeight: 'var(--line-height-body-m)', gap: 8 },
  md: { padding: '8px 14px', fontSize: 'var(--font-size-body-s)', lineHeight: 'var(--line-height-body-s)', gap: 8 },
  sm: { padding: '6px 14px', fontSize: 'var(--font-size-body-xs)', lineHeight: 'var(--line-height-body-xs)', gap: 5 },
}

export default function Button({
  children,
  variant = 'default',
  size = 'lg',
  disabled = false,
  iconLeft,
  iconRight,
  _forceState,
  style,
  ...props
}) {
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)

  const resolvedVariant = variantAliases[variant] || variant
  const config = variants[resolvedVariant] || variants.default
  const sizeConfig = sizes[size] || sizes.lg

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

  const buttonStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: sizeConfig.gap,
    height: sizeConfig.height || undefined,
    padding: sizeConfig.padding,
    backgroundColor: tokens.bg,
    border: `1px solid ${tokens.border}`,
    borderRadius: 'var(--radius-sm)',
    color: tokens.color,
    fontFamily: 'var(--font-family)',
    fontWeight: 'var(--font-weight-semibold)',
    fontSize: sizeConfig.fontSize,
    lineHeight: sizeConfig.lineHeight,
    cursor: disabled ? 'not-allowed' : 'pointer',
    boxSizing: 'border-box',
    whiteSpace: 'nowrap',
    transition: 'background-color 0.15s, border-color 0.15s, color 0.15s',
    ...style,
  }

  return (
    <button
      style={buttonStyle}
      disabled={disabled}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      {...props}
    >
      {iconLeft}
      {children}
      {iconRight}
    </button>
  )
}
