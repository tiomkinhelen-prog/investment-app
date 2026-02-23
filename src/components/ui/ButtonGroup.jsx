import { useState } from 'react'

/* ===== ButtonGroupItem ===== */
const itemStates = {
  default: {
    bg: 'var(--color-grey-50)',
    border: 'var(--color-grey-100)',
    color: 'var(--color-grey-700)',
    iconColor: 'var(--color-grey-700)',
  },
  hover: {
    bg: 'var(--color-green-50)',
    border: 'var(--color-green-700)',
    color: 'var(--color-grey-700)',
    iconColor: 'var(--color-green-700)',
  },
  selected: {
    bg: 'var(--color-green-600)',
    border: 'var(--color-green-600)',
    color: 'var(--color-grey-50)',
    iconColor: 'var(--color-grey-50)',
  },
  disabled: {
    bg: 'var(--color-grey-300)',
    border: 'var(--color-grey-200)',
    color: 'var(--color-grey-600)',
    iconColor: 'var(--color-grey-600)',
  },
}

export function ButtonGroupItem({
  children,
  icon,
  selected = false,
  disabled = false,
  _forceState,
  onClick,
  style,
}) {
  const [hovered, setHovered] = useState(false)

  let state = 'default'
  if (_forceState) {
    state = _forceState
  } else if (disabled) {
    state = 'disabled'
  } else if (selected) {
    state = 'selected'
  } else if (hovered) {
    state = 'hover'
  }

  const tokens = itemStates[state] || itemStates.default

  const itemStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    padding: 12,
    width: 163,
    backgroundColor: tokens.bg,
    borderRight: `1px solid ${tokens.border}`,
    color: tokens.color,
    fontFamily: 'var(--font-family)',
    fontWeight: 'var(--font-weight-medium)',
    fontSize: 'var(--font-size-body-m)',
    lineHeight: 'var(--line-height-body-m)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    border: 'none',
    borderRightStyle: 'solid',
    borderRightWidth: 1,
    borderRightColor: tokens.border,
    boxSizing: 'border-box',
    flexShrink: 0,
    ...style,
  }

  return (
    <button
      style={itemStyle}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {icon && <span style={{ color: tokens.iconColor, display: 'flex' }}>{icon}</span>}
      {children && <span style={{ flex: 1, textAlign: 'left' }}>{children}</span>}
    </button>
  )
}

/* ===== ButtonGroup container ===== */
export default function ButtonGroup({ children, style }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        border: '1px solid var(--color-grey-100)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        ...style,
      }}
    >
      {children}
    </div>
  )
}
