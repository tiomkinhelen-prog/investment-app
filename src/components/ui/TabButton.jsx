import { useState } from 'react'

const stateConfigs = {
  default: {
    bg: 'var(--color-grey-50)',
    border: 'var(--color-grey-100)',
    color: 'var(--color-grey-700)',
  },
  hover: {
    bg: 'var(--color-green-50)',
    border: 'var(--color-grey-100)',
    color: 'var(--color-grey-800)',
  },
  selected: {
    bg: 'var(--color-green-600)',
    border: 'var(--color-green-600)',
    color: 'var(--color-grey-50)',
  },
  disabled: {
    bg: 'var(--color-grey-300)',
    border: 'var(--color-grey-200)',
    color: 'var(--color-grey-600)',
  },
}

export default function TabButton({
  children,
  selected = false,
  disabled = false,
  _forceState,
  position = 'left',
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

  const tokens = stateConfigs[state] || stateConfigs.default

  const borderRadiusMap = {
    left: 'var(--radius-lg) 0 0 var(--radius-lg)',
    right: '0 var(--radius-lg) var(--radius-lg) 0',
    middle: '0',
  }

  const btnStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 177,
    padding: '12px 32px',
    backgroundColor: tokens.bg,
    border: `1px solid ${tokens.border}`,
    borderRadius: borderRadiusMap[position] || borderRadiusMap.left,
    color: tokens.color,
    fontFamily: 'var(--font-family)',
    fontWeight: 'var(--font-weight-medium)',
    fontSize: 'var(--font-size-body-m)',
    lineHeight: 'var(--line-height-body-m)',
    textAlign: 'center',
    cursor: disabled ? 'not-allowed' : 'pointer',
    boxSizing: 'border-box',
    whiteSpace: 'nowrap',
    transition: 'background-color 0.15s, color 0.15s',
    ...style,
  }

  return (
    <button
      style={btnStyle}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}
    </button>
  )
}
