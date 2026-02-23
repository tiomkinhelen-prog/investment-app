import { useState } from 'react'

const colorVariants = {
  blue: {
    default: 'var(--color-blue-500)',
    hover: 'var(--color-blue-400)',
    selected: 'var(--color-blue-500)',
  },
  green: {
    default: 'var(--color-green-600)',
    hover: 'var(--color-green-500)',
    selected: 'var(--color-green-600)',
  },
}

/* Backward compat for old variant names */
const variantAliases = {
  default: 'blue',
  underline: 'blue',
  subtle: 'blue',
  success: 'green',
  danger: 'blue',
}

export default function Link({
  children,
  variant = 'blue',
  disabled = false,
  iconLeft,
  iconRight,
  href = '#',
  _forceState,
  style,
  size,
  ...props
}) {
  const [hovered, setHovered] = useState(false)

  const resolvedVariant = variantAliases[variant] || variant
  const config = colorVariants[resolvedVariant] || colorVariants.blue

  let state = 'default'
  if (_forceState) {
    state = _forceState
  } else if (disabled) {
    state = 'disabled'
  } else if (hovered) {
    state = 'hover'
  }

  let textColor
  if (state === 'disabled') {
    textColor = 'var(--color-grey-600)'
  } else {
    textColor = config[state] || config.default
  }

  const linkStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    fontFamily: 'var(--font-family)',
    fontWeight: 'var(--font-weight-regular)',
    fontSize: 'var(--font-size-body-s)',
    lineHeight: 'var(--line-height-body-s)',
    color: textColor,
    textDecoration: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    backgroundColor: disabled ? 'var(--color-grey-300)' : 'transparent',
    borderRadius: disabled ? 2 : 0,
    transition: 'color 0.15s',
    ...style,
  }

  return (
    <a
      href={disabled ? undefined : href}
      style={linkStyle}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      {...props}
    >
      {iconLeft}
      <span>{children}</span>
      {iconRight}
    </a>
  )
}
