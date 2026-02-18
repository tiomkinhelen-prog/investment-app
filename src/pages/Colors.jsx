import Heading from '../components/ui/Heading'

const scales = [
  { name: 'Green (Primary)', prefix: 'green', desc: 'Main actions, interactive elements, key highlights' },
  { name: 'Blue (Secondary)', prefix: 'blue', desc: 'Additional emphasis and interactive clarity' },
  { name: 'Grey (Base)', prefix: 'grey', desc: 'Surfaces, text, borders, shadows' },
  { name: 'Yellow (Warning)', prefix: 'yellow', desc: 'Caution and non-critical alerts' },
  { name: 'Red (Error)', prefix: 'red', desc: 'Errors and critical issues' },
  { name: 'Orange (Status)', prefix: 'orange', desc: 'States, statuses, tabs' },
  { name: 'Deep Purple', prefix: 'purple', desc: 'States, statuses, tabs' },
  { name: 'Magenta', prefix: 'magenta', desc: 'States, statuses, tabs' },
];

const shades = [800, 700, 600, 500, 400, 300, 200, 150, 100, 50];

function Swatch({ varName, shade }) {
  return (
    <div style={{
      backgroundColor: `var(${varName})`,
      color: shade >= 500 ? '#fff' : 'var(--color-grey-800)',
      borderRadius: 6,
      padding: '14px 6px',
      textAlign: 'center',
      fontSize: 11,
      fontWeight: 600,
      flex: '1 1 72px',
      minWidth: 72,
    }}>
      <div>{shade}</div>
      <div style={{ fontSize: 10, fontWeight: 400, opacity: 0.85, marginTop: 2 }}>{varName}</div>
    </div>
  );
}

export default function Colors() {
  return (
    <div>
      <Heading level={2}>Colors</Heading>
      <p style={{ color: 'var(--color-grey-600)', marginBottom: 'var(--space-8)', fontSize: 'var(--font-size-base)' }}>
        Token-based color palette from the Investment 360 design system.
      </p>

      {scales.map((s) => (
        <div key={s.prefix} style={{ marginBottom: 28 }}>
          <h3 style={{ fontSize: 16, marginBottom: 2 }}>{s.name}</h3>
          <p style={{ fontSize: 12, color: 'var(--color-grey-500)', marginBottom: 10 }}>{s.desc}</p>
          <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
            {shades.map((shade) => (
              <Swatch key={shade} varName={`--color-${s.prefix}-${shade}`} shade={shade} />
            ))}
          </div>
        </div>
      ))}

      <div style={{ marginBottom: 28 }}>
        <h3 style={{ fontSize: 16, marginBottom: 10 }}>Foundation</h3>
        <div style={{ display: 'flex', gap: 4 }}>
          {[
            { label: 'White', v: '--color-white', dark: false },
            { label: 'Black', v: '--color-black', dark: true },
            { label: 'Menu bg', v: '--color-menu-bg', dark: false },
          ].map(({ label, v, dark }) => (
            <div key={v} style={{
              backgroundColor: `var(${v})`,
              color: dark ? '#fff' : 'var(--color-grey-800)',
              border: '1px solid var(--color-grey-200)',
              borderRadius: 6,
              padding: '14px 20px',
              fontSize: 12,
              fontWeight: 600,
              textAlign: 'center',
            }}>
              <div>{label}</div>
              <div style={{ fontSize: 10, fontWeight: 400, opacity: 0.85, marginTop: 2 }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
