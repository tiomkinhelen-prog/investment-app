import { useState } from 'react'
import { NotificationsNoneIcon } from './Icons'
import Badge from './Badge'

export default function NotificationBell({
  count = 2,
  _forceState,
  onClick,
  style,
}) {
  const [hovered, setHovered] = useState(false)

  const state = _forceState || (hovered ? 'hover' : 'default')

  return (
    <button
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        width: 36,
        height: 36,
        padding: 8,
        border: 'none',
        backgroundColor: state === 'hover' ? 'var(--color-green-50)' : 'transparent',
        borderRadius: state === 'hover' ? 100 : 0,
        cursor: 'pointer',
        boxSizing: 'border-box',
        ...style,
      }}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={{ flexShrink: 0, width: 24, height: 24, overflow: 'hidden', position: 'relative' }}>
        <NotificationsNoneIcon size={24} color="var(--color-grey-700)" />
      </div>
      {count > 0 && (
        <Badge
          count={count}
          style={{
            position: 'absolute',
            left: 19,
            top: 6,
            alignItems: 'flex-end',
          }}
        />
      )}
    </button>
  )
}
