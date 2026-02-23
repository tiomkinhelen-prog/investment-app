import { useState } from 'react'
import Colors from './pages/Colors'
import TypographyPage from './pages/Typography'
import Buttons from './pages/Buttons'
import Links from './pages/Links'
import Avatars from './pages/Avatars'
import ButtonsDemo from './pages/ButtonsDemo'
import SearchNotificationsDemo from './pages/SearchNotificationsDemo'

const pages = [
  { key: 'colors', label: 'Colors', component: Colors },
  { key: 'typography', label: 'Typography', component: TypographyPage },
  { key: 'buttons-demo', label: '👆🏻 Buttons + 🔗 Link + 📚 Button Group', component: ButtonsDemo },
  { key: 'search-notifications', label: '🔎 Search + 🔔 Notification', component: SearchNotificationsDemo },
  { key: 'links', label: 'Links', component: Links },
  { key: 'avatars', label: 'Avatars', component: Avatars },
]

export default function App() {
  const [active, setActive] = useState('typography')
  const ActivePage = pages.find((p) => p.key === active).component

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <nav style={{
        width: 220,
        flexShrink: 0,
        backgroundColor: 'var(--color-menu-bg)',
        borderRight: '1px solid var(--color-grey-150)',
        padding: 'var(--space-6) 0',
        display: 'flex',
        flexDirection: 'column',
      }}>
        <div style={{
          padding: '0 var(--space-5)',
          marginBottom: 'var(--space-6)',
          fontSize: 'var(--font-size-base)',
          fontWeight: 'var(--font-weight-bold)',
          color: 'var(--color-green-700)',
          letterSpacing: -0.3,
        }}>
          Investment 360
        </div>
        <div style={{
          padding: '0 20px',
          marginBottom: 8,
          fontSize: 11,
          fontWeight: 600,
          color: 'var(--color-grey-500)',
          textTransform: 'uppercase',
          letterSpacing: 0.8,
        }}>
          Design System
        </div>
        {pages.map(({ key, label }) => {
          const isActive = key === active
          return (
            <button
              key={key}
              onClick={() => setActive(key)}
              style={{
                display: 'block',
                width: '100%',
                textAlign: 'left',
                background: isActive ? 'var(--color-green-50)' : 'transparent',
                color: isActive ? 'var(--color-green-800)' : 'var(--color-grey-700)',
                fontWeight: isActive ? 600 : 400,
                border: 'none',
                borderRight: isActive ? '3px solid var(--color-green-600)' : '3px solid transparent',
                padding: '10px 20px',
                fontSize: 14,
                cursor: 'pointer',
                fontFamily: 'inherit',
                borderRadius: 0,
                transition: 'background 0.15s, color 0.15s',
              }}
            >
              {label}
            </button>
          )
        })}
      </nav>

      {/* Main content */}
      <main style={{ flex: 1, padding: '32px 40px', overflowY: 'auto' }}>
        <ActivePage />
      </main>
    </div>
  )
}
