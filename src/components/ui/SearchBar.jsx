import { useState } from 'react'
import { SearchIcon, CloseIcon } from './Icons'
import SearchResultItem from './SearchResultItem'

/**
 * Figma component "Search bar" with 5 variants:
 *   search="Search button"         → collapsed 36x36 icon
 *   search="Hover search button"   → collapsed 36x36 icon, bg green-50
 *   search="search field"          → expanded 300x36, empty placeholder
 *   search="Interim"               → expanded 300x36, blinking cursor
 *   search="Search result"         → expanded 300px, dropdown with results
 */
export default function SearchBar({
  search = 'Search result',
  label = 'Search re',
  results = [],
  style,
}) {
  const [hovered, setHovered] = useState(false)

  const isCollapsed = search === 'Search button' || search === 'Hover search button'
  const isSearchField = search === 'search field'
  const isInterim = search === 'Interim'
  const isSearchResult = search === 'Search result'

  /* ── Collapsed states: 36x36 circle ── */
  if (isCollapsed) {
    const hasBg = search === 'Hover search button'
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          width: 36,
          height: 36,
          padding: '10px 8px',
          borderRadius: 43,
          overflow: 'hidden',
          backgroundColor: hasBg ? 'var(--color-green-50)' : 'transparent',
          boxSizing: 'border-box',
          cursor: 'pointer',
          ...style,
        }}
      >
        {/* Inner row clipped to only show search icon */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            width: 230,
            flexShrink: 0,
          }}
        >
          <div style={{ flexShrink: 0, width: 24, height: 24, overflow: 'hidden' }}>
            <SearchIcon size={24} color="var(--color-grey-700)" />
          </div>
          <div
            style={{
              flex: '1 0 0',
              fontFamily: 'var(--font-family)',
              fontWeight: 'var(--font-weight-regular)',
              fontSize: 'var(--font-size-body-s)',
              lineHeight: 'var(--line-height-body-s)',
              color: 'var(--color-grey-600)',
            }}
          >
            Search...
          </div>
          <div style={{ flexShrink: 0, width: 24, height: 24, overflow: 'hidden' }}>
            <CloseIcon size={24} color="var(--color-grey-600)" />
          </div>
        </div>
      </div>
    )
  }

  /* ── Expanded states: search field / Interim / Search result ── */
  const showShadow = isSearchResult
  const containerHeight = (isSearchField || isInterim) ? 36 : undefined

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        width: 300,
        height: containerHeight,
        justifyContent: containerHeight ? 'center' : undefined,
        padding: 10,
        backgroundColor: 'var(--color-white)',
        border: '1px solid var(--color-grey-100)',
        borderRadius: 'var(--radius-lg)',
        boxShadow: showShadow ? '0px 2px 4px 0px rgba(69, 77, 94, 0.1)' : 'none',
        gap: isSearchResult ? 8 : undefined,
        overflow: 'hidden',
        boxSizing: 'border-box',
        ...style,
      }}
    >
      {/* Search input row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: (isSearchField || isInterim) ? 10 : 8,
          width: 280,
          flexShrink: 0,
          position: 'relative',
        }}
      >
        <div style={{ flexShrink: 0, width: 24, height: 24, overflow: 'hidden' }}>
          <SearchIcon size={24} color="var(--color-grey-600)" />
        </div>
        <div
          style={{
            flex: '1 0 0',
            fontFamily: 'var(--font-family)',
            fontWeight: 'var(--font-weight-regular)',
            fontSize: 'var(--font-size-body-s)',
            lineHeight: 'var(--line-height-body-s)',
            color: isSearchResult ? 'var(--color-grey-700)' : 'var(--color-grey-600)',
            minWidth: 1,
            minHeight: 1,
          }}
        >
          {isSearchResult ? label : 'Search...'}
        </div>
        <div style={{ flexShrink: 0, width: 24, height: 24, overflow: 'hidden' }}>
          <CloseIcon size={24} color="var(--color-grey-600)" />
        </div>

        {/* Search blinker */}
        {(isSearchResult || isInterim) && (
          <div
            style={{
              position: 'absolute',
              left: isInterim ? 27 : 96,
              top: isInterim ? 4 : 6,
              width: 0,
              height: 14,
            }}
          >
            <div
              style={{
                width: 1,
                height: 14,
                backgroundColor: 'var(--color-grey-800)',
                animation: isInterim ? 'searchBlink 1s step-end infinite' : 'none',
                opacity: isSearchResult ? 1 : undefined,
              }}
            />
            {isInterim && (
              <style>{`@keyframes searchBlink { 0%, 100% { opacity: 1; } 50% { opacity: 0.1; } }`}</style>
            )}
          </div>
        )}
      </div>

      {/* Divider line */}
      {isSearchResult && (
        <div
          style={{
            width: 272,
            height: 1,
            backgroundColor: 'var(--color-grey-100)',
            flexShrink: 0,
          }}
        />
      )}

      {/* Search results list */}
      {isSearchResult && results.length > 0 && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            alignItems: 'flex-start',
            width: '100%',
            overflow: 'hidden',
            flexShrink: 0,
          }}
        >
          {results.map((item, index) => (
            <SearchResultItem
              key={index}
              text={item.text}
              count={item.count}
              style={{ width: 300 }}
            />
          ))}
        </div>
      )}
    </div>
  )
}
