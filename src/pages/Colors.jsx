const scales = [
  {
    name: 'Green (Primary)',
    prefix: 'green',
    desc: 'The primary color, also knows as a brand color. Used for main actions, interactive elements, and key highlights.\nAvoid using it for informational or decorative purposes.',
    shades: [
      { shade: 800, hex: '#075817' },
      { shade: 700, hex: '#0B8423' },
      { shade: 600, hex: '#0EB12E' },
      { shade: 500, hex: '#12DD3A' },
      { shade: 400, hex: '#41E461' },
      { shade: 300, hex: '#71EA89' },
      { shade: 200, hex: '#A0F1B0' },
      { shade: 150, hex: '#B8F5C4' },
      { shade: 100, hex: '#D0F8D8' },
      { shade: 50, hex: '#E7FCEB' },
    ],
  },
  {
    name: 'Blue (Secondary)',
    prefix: 'blue',
    desc: 'The blue secondary color supports the primary brand color by providing additional emphasis, visual balance, and interactive clarity.',
    shades: [
      { shade: 800, hex: '#103066' },
      { shade: 700, hex: '#194999' },
      { shade: 600, hex: '#2161CC' },
      { shade: 500, hex: '#2979FF' },
      { shade: 400, hex: '#5494FF' },
      { shade: 300, hex: '#7FAFFF' },
      { shade: 200, hex: '#A9C9FF' },
      { shade: 150, hex: '#D4E4FF' },
      { shade: 100, hex: '#DFEBFF' },
      { shade: 50, hex: '#F4F8FF' },
    ],
  },
  {
    name: 'Grey (Base)',
    prefix: 'grey',
    desc: 'The grey base scale forms the structural foundation of the interface. It provides the underlying surfaces, text tones, borders, and shadows that define the product\u2019s visual hierarchy.',
    shades: [
      { shade: 800, hex: '#162136' },
      { shade: 700, hex: '#454D5E' },
      { shade: 600, hex: '#737A86' },
      { shade: 500, hex: '#A2A6AF' },
      { shade: 400, hex: '#B9BCC3' },
      { shade: 300, hex: '#D0D3D7' },
      { shade: 200, hex: '#DCDEE1' },
      { shade: 150, hex: '#E8E9EB' },
      { shade: 100, hex: '#F3F4F5' },
      { shade: 50, hex: '#FAFBFB' },
    ],
  },
  {
    name: 'Yellow',
    prefix: 'yellow',
    desc: 'Yellow is used to communicate caution, non-critical alerts, and areas where the user should pay attention. It provides early visual feedback without signaling immediate danger.',
    shades: [
      { shade: 800, hex: '#664D03' },
      { shade: 700, hex: '#997404' },
      { shade: 600, hex: '#CC9A06' },
      { shade: 500, hex: '#FFC107' },
      { shade: 400, hex: '#FFCD39' },
      { shade: 300, hex: '#FFDA6A' },
      { shade: 200, hex: '#FFE69C' },
      { shade: 150, hex: '#FFF3CD' },
      { shade: 100, hex: '#FFF9E6' },
      { shade: 50, hex: '#FFFCF3' },
    ],
  },
  {
    name: 'Red',
    prefix: 'red',
    desc: 'Red is used to communicate errors, critical issues, and actions that require immediate attention. It provides strong visual feedback that something has failed, is invalid, or needs urgent resolution.',
    shades: [
      { shade: 800, hex: '#620023' },
      { shade: 700, hex: '#930034' },
      { shade: 600, hex: '#C40046' },
      { shade: 500, hex: '#F50057' },
      { shade: 400, hex: '#F73379' },
      { shade: 300, hex: '#F9669A' },
      { shade: 200, hex: '#FB99BC' },
      { shade: 150, hex: '#FDCCDD' },
      { shade: 100, hex: '#FEE5EE' },
      { shade: 50, hex: '#FEF2F7' },
    ],
  },
  {
    name: 'Orange',
    prefix: 'orange',
    desc: 'Orange color for indicate some states, statuses, tabs',
    shades: [
      { shade: 800, hex: '#661800' },
      { shade: 700, hex: '#992500' },
      { shade: 600, hex: '#CC3100' },
      { shade: 500, hex: '#FF3D00' },
      { shade: 400, hex: '#FF6433' },
      { shade: 300, hex: '#FF8B66' },
      { shade: 200, hex: '#FFB199' },
      { shade: 150, hex: '#FFD8CC' },
      { shade: 100, hex: '#FFECE5' },
      { shade: 50, hex: '#FFF5F2' },
    ],
  },
  {
    name: 'Deep Purple',
    prefix: 'purple',
    desc: 'Purple color for indicate some states, statuses, tabs',
    shades: [
      { shade: 800, hex: '#280C66' },
      { shade: 700, hex: '#3D1399' },
      { shade: 600, hex: '#5119CC' },
      { shade: 500, hex: '#651FFF' },
      { shade: 400, hex: '#844CFF' },
      { shade: 300, hex: '#A379FF' },
      { shade: 200, hex: '#C1A5FF' },
      { shade: 150, hex: '#E0D2FF' },
      { shade: 100, hex: '#F0E9FF' },
      { shade: 50, hex: '#F7F4FF' },
    ],
  },
  {
    name: 'Magenta',
    prefix: 'magenta',
    desc: 'Purple color for indicate some states, statuses, tabs',
    shades: [
      { shade: 800, hex: '#550064' },
      { shade: 700, hex: '#800095' },
      { shade: 600, hex: '#AA00C7' },
      { shade: 500, hex: '#D500F9' },
      { shade: 400, hex: '#DD33FA' },
      { shade: 300, hex: '#E666FB' },
      { shade: 200, hex: '#EE99FD' },
      { shade: 150, hex: '#F7CCFE' },
      { shade: 100, hex: '#FBE5FE' },
      { shade: 50, hex: '#FDF2FF' },
    ],
  },
]

const foundationSwatches = [
  { label: 'White', hex: '#FFFFFF', varName: '--color-white', dark: false, hasBorder: true },
  { label: 'Black', hex: '#000000', varName: '--color-black', dark: true, hasBorder: false },
  { label: 'Menu bg', hex: '#FAFCF9', varName: '--color-menu-bg', dark: false, hasBorder: true },
]

const gradientSwatches = [
  {
    label: 'Grey',
    gradient: 'linear-gradient(-63.9deg, #454D5E 3.68%, #737A86 97.59%)',
  },
  {
    label: 'Orange',
    gradient: 'linear-gradient(-59.9deg, #FF3D00 3.64%, #FF6433 96.45%)',
  },
  {
    label: 'Magenta',
    gradient: 'linear-gradient(-60.2deg, #AA00C7 3.67%, #D500F9 97.23%)',
  },
  {
    label: 'Deep Purple',
    gradient: 'linear-gradient(-60.4deg, #5119CC 7.42%, #844CFF 97.22%)',
  },
  {
    label: 'Blue',
    gradient: 'linear-gradient(-61.3deg, #2161CC 1.90%, #2979FF 95.09%)',
  },
]

/* ── Swatch ── */
function Swatch({ varName, hex, hasBorder }) {
  return (
    <div>
      <div style={{
        backgroundColor: `var(${varName})`,
        width: 192,
        height: 106,
        borderRadius: 20,
        border: hasBorder ? '1px solid var(--color-grey-150)' : 'none',
        boxSizing: 'border-box',
      }} />
      <div style={{ marginTop: 24 }}>
        <div style={{
          fontFamily: 'var(--font-family)',
          fontWeight: 'var(--font-weight-bold)',
          fontSize: 20,
          lineHeight: '24px',
          color: '#000000',
        }}>
          {hex.replace('#', '')}
        </div>
      </div>
    </div>
  )
}

/* ── Shade swatch with shade number + hex ── */
function ShadeSwatch({ shade, hex, varName }) {
  return (
    <div>
      <div style={{
        backgroundColor: `var(${varName})`,
        width: 192,
        height: 106,
        borderRadius: 20,
        boxSizing: 'border-box',
      }} />
      <div style={{ marginTop: 24 }}>
        <div style={{
          fontFamily: 'var(--font-family)',
          fontWeight: 'var(--font-weight-bold)',
          fontSize: 20,
          lineHeight: '24px',
          color: '#000000',
        }}>
          {shade}
        </div>
        <div style={{
          fontFamily: 'var(--font-family)',
          fontWeight: 'var(--font-weight-regular)',
          fontSize: 20,
          lineHeight: '24px',
          color: '#000000',
        }}>
          {hex}
        </div>
      </div>
    </div>
  )
}

/* ── Color scale section ── */
function ColorSection({ name, prefix, desc, shades }) {
  return (
    <div style={{ marginBottom: 120 }}>
      {/* Section title */}
      <div style={{
        fontFamily: 'var(--font-family)',
        fontWeight: 'var(--font-weight-medium)',
        fontSize: 40,
        lineHeight: 'normal',
        letterSpacing: 0.1,
        color: 'var(--color-grey-800)',
      }}>
        {name}
      </div>

      {/* Description */}
      <div style={{
        fontFamily: 'var(--font-family)',
        fontWeight: 'var(--font-weight-regular)',
        fontSize: 20,
        lineHeight: '28px',
        letterSpacing: 0.1,
        color: 'var(--color-grey-700)',
        maxWidth: 1155,
        marginTop: 35,
        whiteSpace: 'pre-wrap',
      }}>
        {desc}
      </div>

      {/* Swatches */}
      <div style={{
        display: 'flex',
        gap: 33,
        flexWrap: 'wrap',
        marginTop: 45,
      }}>
        {shades.map((s) => (
          <ShadeSwatch
            key={s.shade}
            shade={s.shade}
            hex={s.hex}
            varName={`--color-${prefix}-${s.shade}`}
          />
        ))}
      </div>
    </div>
  )
}

/* ── Main page ── */
export default function Colors() {
  return (
    <div>
      {/* ── Header (green banner) ── */}
      <div style={{
        backgroundColor: 'var(--color-green-50)',
        borderTop: '14px solid var(--color-green-500)',
        borderRadius: 'var(--radius-lg)',
        padding: '53px 97px 55px',
        marginBottom: 119,
      }}>
        {/* "Investment 360" */}
        <div style={{
          fontFamily: 'var(--font-family)',
          fontWeight: 'var(--font-weight-bold)',
          fontSize: 'var(--font-size-h6)',
          lineHeight: 'var(--line-height-h6)',
          letterSpacing: -0.24,
          color: 'var(--color-grey-800)',
        }}>
          Investment 360
        </div>

        {/* Emoji + Title row */}
        <div style={{
          display: 'flex',
          alignItems: 'baseline',
          gap: 0,
          marginTop: 88,
        }}>
          <span style={{
            fontFamily: 'var(--font-family)',
            fontWeight: 'var(--font-weight-light)',
            fontSize: 'var(--font-size-display-96)',
            lineHeight: 'var(--line-height-display-96)',
            letterSpacing: -2,
          }}>
            {'\uD83C\uDFA8'}
          </span>
          <span style={{
            fontFamily: 'var(--font-family)',
            fontWeight: 'var(--font-weight-semibold)',
            fontSize: 'var(--font-size-display-82)',
            lineHeight: 'var(--line-height-display-82)',
            letterSpacing: -2,
            color: 'var(--color-grey-800)',
            marginLeft: 37,
          }}>
            Colors
          </span>
        </div>

        {/* Description */}
        <div style={{
          fontFamily: 'var(--font-family)',
          fontWeight: 'var(--font-weight-regular)',
          fontSize: 'var(--font-size-h6)',
          lineHeight: 'var(--line-height-h6)',
          letterSpacing: -0.24,
          color: 'var(--color-grey-700)',
          maxWidth: 1349,
          marginTop: 56,
          whiteSpace: 'pre-wrap',
        }}>
          The color system defines the visual foundation of the product's interface. It ensures consistency across all components, screens, and states, while supporting accessibility, brand recognition, and clear communication. Colors are organized into functional categories (UI, semantic, and data visualization) and governed by design tokens for scalability and multi-theme support.
        </div>
      </div>

      {/* ── Color scale sections ── */}
      {scales.map((scale) => (
        <ColorSection key={scale.prefix} {...scale} />
      ))}

      {/* ── Foundation ── */}
      <div style={{ marginBottom: 120 }}>
        <div style={{
          fontFamily: 'var(--font-family)',
          fontWeight: 'var(--font-weight-medium)',
          fontSize: 40,
          lineHeight: 'normal',
          letterSpacing: 0.1,
          color: 'var(--color-grey-800)',
        }}>
          Foundation
        </div>

        <div style={{
          fontFamily: 'var(--font-family)',
          fontWeight: 'var(--font-weight-regular)',
          fontSize: 20,
          lineHeight: '28px',
          letterSpacing: 0.1,
          color: 'var(--color-grey-700)',
          maxWidth: 1155,
          marginTop: 35,
        }}>
          White and black colors
        </div>

        <div style={{
          display: 'flex',
          gap: 33,
          flexWrap: 'wrap',
          marginTop: 45,
        }}>
          {foundationSwatches.map((s) => (
            <div key={s.varName}>
              <div style={{
                backgroundColor: `var(${s.varName})`,
                width: 192,
                height: 106,
                borderRadius: 20,
                border: s.hasBorder ? '1px solid var(--color-grey-150)' : 'none',
                boxSizing: 'border-box',
              }} />
              <div style={{ marginTop: 24 }}>
                <div style={{
                  fontFamily: 'var(--font-family)',
                  fontWeight: 'var(--font-weight-bold)',
                  fontSize: 20,
                  lineHeight: '24px',
                  color: '#000000',
                }}>
                  {s.label}
                </div>
                <div style={{
                  fontFamily: 'var(--font-family)',
                  fontWeight: 'var(--font-weight-regular)',
                  fontSize: 20,
                  lineHeight: '24px',
                  color: '#000000',
                }}>
                  {s.hex}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Gradient ── */}
      <div style={{ marginBottom: 120 }}>
        <div style={{
          fontFamily: 'var(--font-family)',
          fontWeight: 'var(--font-weight-medium)',
          fontSize: 40,
          lineHeight: 'normal',
          letterSpacing: 0.1,
          color: 'var(--color-grey-800)',
        }}>
          Gradient
        </div>

        <div style={{
          display: 'flex',
          gap: 33,
          flexWrap: 'wrap',
          marginTop: 45,
        }}>
          {gradientSwatches.map((s) => (
            <div key={s.label}>
              <div style={{
                backgroundImage: s.gradient,
                width: 192,
                height: 106,
                borderRadius: 20,
              }} />
              <div style={{ marginTop: 24 }}>
                <div style={{
                  fontFamily: 'var(--font-family)',
                  fontWeight: 'var(--font-weight-bold)',
                  fontSize: 20,
                  lineHeight: '24px',
                  color: '#000000',
                }}>
                  {s.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
