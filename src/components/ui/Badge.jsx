export default function Badge({ count = 2, style }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        width: 14,
        height: 14,
        borderRadius: 'var(--radius-xl)',
        backgroundColor: 'var(--color-red-500)',
        padding: 4,
        boxSizing: 'border-box',
        ...style,
      }}
    >
      <span
        style={{
          fontFamily: 'var(--font-family)',
          fontWeight: 'var(--font-weight-semibold)',
          fontSize: 8,
          lineHeight: '10px',
          color: 'var(--color-grey-50)',
          whiteSpace: 'nowrap',
        }}
      >
        {count}
      </span>
    </div>
  )
}
