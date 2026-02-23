import { SettingsIcon } from './Icons'
import NotificationItem from './NotificationItem'

export default function NotificationsPanel({
  notifications = [],
  style,
}) {
  return (
    <div
      style={{
        width: 300,
        backgroundColor: 'var(--color-grey-50)',
        border: '1px solid var(--color-grey-100)',
        borderRadius: 'var(--radius-lg)',
        boxShadow: '0px 2px 4px 0px rgba(69, 77, 94, 0.1)',
        padding: '8px 10px',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        overflow: 'hidden',
        ...style,
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          width: 280,
        }}
      >
        <div
          style={{
            flex: '1 0 0',
            fontFamily: 'var(--font-family)',
            fontWeight: 'var(--font-weight-semibold)',
            fontSize: 'var(--font-size-body-s)',
            lineHeight: 'var(--line-height-body-s)',
            color: 'var(--color-grey-800)',
          }}
        >
          Notifications
        </div>
        <div style={{ flexShrink: 0, width: 24, height: 24, overflow: 'hidden', padding: '1px 2px', boxSizing: 'border-box' }}>
          <SettingsIcon size={24} color="var(--color-grey-600)" />
        </div>
      </div>

      {/* Divider */}
      <div
        style={{
          width: 272,
          height: 1,
          backgroundColor: 'var(--color-grey-100)',
          flexShrink: 0,
        }}
      />

      {/* Notification list */}
      {notifications.map((item, index) => (
        <NotificationItem
          key={index}
          text={item.text}
          timestamp={item.timestamp}
          isNew={item.isNew}
          _forceState={item._forceState}
          style={{ width: '100%' }}
        />
      ))}
    </div>
  )
}
