import { TextSnippetIcon } from './Icons'

export default function SearchResultItem({
  text = 'Search result',
  count = '12 result',
  style,
}) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: 2,
        width: 300,
        boxSizing: 'border-box',
        ...style,
      }}
    >
      <div style={{ flexShrink: 0, width: 24, height: 24, overflow: 'hidden', position: 'relative' }}>
        <TextSnippetIcon size={24} color="var(--color-grey-600)" />
      </div>
      <div
        style={{
          width: 194,
          flexShrink: 0,
          fontFamily: 'var(--font-family)',
          fontWeight: 'var(--font-weight-regular)',
          fontSize: 'var(--font-size-body-s)',
          lineHeight: 'var(--line-height-body-s)',
          color: 'var(--color-grey-700)',
        }}
      >
        {text}
      </div>
      <div
        style={{
          flexShrink: 0,
          fontFamily: 'var(--font-family)',
          fontWeight: 'var(--font-weight-regular)',
          fontSize: 12,
          lineHeight: '18px',
          color: 'var(--color-grey-600)',
          textAlign: 'right',
          whiteSpace: 'nowrap',
        }}
      >
        {count}
      </div>
    </div>
  )
}
