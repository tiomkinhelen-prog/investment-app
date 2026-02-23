import { useState } from 'react'
import { PersonIcon, MoreVertIcon } from './Icons'

export default function NotificationItem({
  text = 'You have a new statistics based on yearly stock results ',
  timestamp = '59 min ago',
  isNew = false,
  _forceState,
  style,
}) {
  const [hovered, setHovered] = useState(false)

  const state = _forceState || (hovered ? 'hover' : 'default')

  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'flex-start',
        gap: 10,
        width: 276,
        padding: '12px 8px',
        borderBottom: '1px solid var(--color-grey-100)',
        backgroundColor: state === 'hover' ? 'var(--color-green-50)' : 'transparent',
        boxSizing: 'border-box',
        overflow: 'hidden',
        ...style,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* New indicator dot */}
      {isNew && (
        <div
          style={{
            position: 'absolute',
            left: 3,
            top: 22,
            width: 4,
            height: 4,
            borderRadius: '50%',
            backgroundColor: 'var(--color-green-600)',
          }}
        />
      )}

      {/* person icon */}
      <div style={{ flexShrink: 0, width: 24, height: 24, overflow: 'hidden', position: 'relative' }}>
        <PersonIcon size={24} color="var(--color-grey-600)" />
      </div>

      {/* Content */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          flex: '1 0 0',
          gap: 12,
          alignItems: 'flex-start',
          minWidth: 0,
          minHeight: 1,
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-family)',
            fontWeight: 'var(--font-weight-regular)',
            fontSize: 'var(--font-size-body-s)',
            lineHeight: 'var(--line-height-body-s)',
            color: 'var(--color-grey-700)',
            width: '100%',
          }}
        >
          {text}
        </div>
        {/* Link */}
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span
            style={{
              fontFamily: 'var(--font-family)',
              fontWeight: 'var(--font-weight-regular)',
              fontSize: 'var(--font-size-body-s)',
              lineHeight: 'var(--line-height-body-s)',
              color: 'var(--color-blue-500)',
              whiteSpace: 'nowrap',
            }}
          >
            {timestamp}
          </span>
        </div>
      </div>

      {/* more_vert icon */}
      <div style={{ flexShrink: 0, width: 24, height: 24, overflow: 'hidden', position: 'relative' }}>
        <MoreVertIcon size={24} color="var(--color-grey-600)" />
      </div>
    </div>
  )
}
