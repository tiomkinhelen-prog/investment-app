import Badge from '../components/ui/Badge'
import NotificationBell from '../components/ui/NotificationBell'
import NotificationItem from '../components/ui/NotificationItem'
import NotificationsPanel from '../components/ui/NotificationsPanel'
import SearchBar from '../components/ui/SearchBar'
import SearchResultItem from '../components/ui/SearchResultItem'

const sectionTitle = {
  fontFamily: 'var(--font-family)',
  fontWeight: 'var(--font-weight-bold)',
  fontSize: 'var(--font-size-h5)',
  lineHeight: 'var(--line-height-h5)',
  color: 'var(--color-grey-800)',
}

const sampleResults = [
  { text: 'Search result', count: '12 result' },
  { text: 'Search result', count: '12 result' },
  { text: 'Search result', count: '12 result' },
  { text: 'Search result', count: '12 result' },
  { text: 'Search result', count: '12 result' },
  { text: 'Search result', count: '12 result' },
]

const panelNotifications = [
  { text: 'You have a new statistics based on yearly stock results ', timestamp: '59 min ago', isNew: true },
  { text: 'You have a new statistics based on yearly stock results ', timestamp: '59 min ago', isNew: true },
  { text: 'You have a new statistics based on yearly stock results ', timestamp: '59 min ago', isNew: false },
  { text: 'You have a new statistics based on yearly stock results ', timestamp: '59 min ago', isNew: false },
  { text: 'You have a new statistics based on yearly stock results ', timestamp: '59 min ago', isNew: false },
]

export default function SearchNotificationsDemo() {
  return (
    <div>
      {/* ═══ Page header ═══ */}
      <div style={{
        backgroundColor: 'var(--color-green-50)',
        borderTop: '14px solid var(--color-green-600)',
        borderRadius: 'var(--radius-lg)',
        padding: '40px 48px',
        marginBottom: 40,
      }}>
        <div style={{
          fontFamily: 'var(--font-family)',
          fontWeight: 'var(--font-weight-medium)',
          fontSize: 'var(--font-size-body-s)',
          color: 'var(--color-green-700)',
          marginBottom: 24,
        }}>
          Investment 360
        </div>
        <h2 style={{
          fontFamily: 'var(--font-family)',
          fontWeight: 'var(--font-weight-bold)',
          fontSize: 'var(--font-size-h3)',
          lineHeight: 'var(--line-height-h3)',
          color: 'var(--color-grey-800)',
          margin: '0 0 24px',
        }}>
          {'🔎 Search + 🔔 Notification'}
        </h2>
        <p style={{
          fontFamily: 'var(--font-family)',
          fontWeight: 'var(--font-weight-regular)',
          fontSize: 'var(--font-size-body-m)',
          lineHeight: 'var(--line-height-body-m)',
          color: 'var(--color-grey-700)',
          maxWidth: 1349,
          margin: 0,
        }}>
          {'• The Search component allows users to quickly locate information, objects, or content within a defined scope. It improves findability and reduces time to action by filtering or retrieving relevant results based on input queries.\n\n• Notifications inform users about events, updates, system responses, or required actions. They help maintain awareness without interrupting core tasks unless absolutely necessary'}
        </p>
      </div>

      {/* ═══ Search section ═══ */}
      <div style={{ ...sectionTitle, marginBottom: 32 }}>Search</div>

      {/* Search bar frame — matches Figma "Search bar" frame layout */}
      <div style={{ display: 'flex', gap: 40, flexWrap: 'wrap', alignItems: 'flex-start', marginBottom: 40 }}>
        {/* Left column: Search states stacked */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Search result (expanded with results) */}
          <SearchBar search="Search result" label="Search re" results={sampleResults} />

          {/* search field (empty expanded) */}
          <SearchBar search="search field" />

          {/* Collapsed buttons side by side */}
          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <SearchBar search="Search button" />
            <SearchBar search="Hover search button" />
          </div>

          {/* Interim (blinking cursor) */}
          <SearchBar search="Interim" />
        </div>

        {/* Right column: standalone Search result item */}
        <div style={{ paddingTop: 0 }}>
          <SearchResultItem text="Search result" count="12 result" />
        </div>
      </div>

      {/* ═══ Divider ═══ */}
      <div style={{
        width: '100%',
        height: 1,
        backgroundColor: 'var(--color-grey-150)',
        margin: '40px 0 32px',
      }} />

      {/* ═══ Notifications section ═══ */}
      <div style={{ ...sectionTitle, marginBottom: 32 }}>Notifications</div>

      <div style={{ display: 'flex', gap: 40, flexWrap: 'wrap', alignItems: 'flex-start' }}>
        {/* .Snackbar — 2×2 grid matching Figma frame */}
        <div style={{ width: 612 }}>
          <div style={{ display: 'flex', gap: 0, flexWrap: 'wrap' }}>
            {/* Row 1: Old Default + Old Hover */}
            <div style={{ display: 'flex' }}>
              <div style={{ padding: 16 }}>
                <NotificationItem
                  text="You have a new statistics based on yearly stock results "
                  timestamp="59 min ago"
                  isNew={false}
                  _forceState="default"
                />
              </div>
              <div style={{ padding: 16 }}>
                <NotificationItem
                  text="You have a new statistics based on yearly stock results "
                  timestamp="59 min ago"
                  isNew={false}
                  _forceState="hover"
                />
              </div>
            </div>
            {/* Row 2: New Default + New Hover */}
            <div style={{ display: 'flex' }}>
              <div style={{ padding: 16 }}>
                <NotificationItem
                  text="You have a new statistics based on yearly stock results "
                  timestamp="59 min ago"
                  isNew={true}
                  _forceState="default"
                />
              </div>
              <div style={{ padding: 16 }}>
                <NotificationItem
                  text="You have a new statistics based on yearly stock results "
                  timestamp="59 min ago"
                  isNew={true}
                  _forceState="hover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* BellWrapper — Variant 1 (closed) + Variant 2 (open) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <NotificationBell count={2} _forceState="default" />
          <div style={{ position: 'relative' }}>
            <NotificationBell count={2} _forceState="hover" />
          </div>
        </div>

        {/* Notifications bar (full panel) */}
        <NotificationsPanel notifications={panelNotifications} />

        {/* Bell — default + hover */}
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <NotificationBell count={2} _forceState="default" />
          <NotificationBell count={2} _forceState="hover" />
        </div>
      </div>
    </div>
  )
}
