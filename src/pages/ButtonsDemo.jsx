import Button from '../components/ui/Button'
import Link from '../components/ui/Link'
import TextButton from '../components/ui/TextButton'
import IconButton from '../components/ui/IconButton'
import ButtonGroup, { ButtonGroupItem } from '../components/ui/ButtonGroup'
import TabButton from '../components/ui/TabButton'
import GenAiButton from '../components/ui/GenAiButton'
import MenuButton from '../components/ui/MenuButton'
import { InfoIcon, DeleteIcon, OpenInNewIcon, AddCircleOutlineIcon, SparkleIcon } from '../components/ui/Icons'

/* ═══ Variant / state arrays matching Figma row/column order ═══ */
const buttonVariants = [
  { key: 'default' },
  { key: 'outline' },
  { key: 'transparent' },
  { key: 'red' },
  { key: 'redOutline' },
  { key: 'blue' },
  { key: 'blueOutline' },
]
const buttonStates = ['default', 'hover', 'focus', 'disabled']

const textButtonVariants = ['blue', 'green', 'red', 'grey']
const textButtonStates = ['default', 'hover', 'selected', 'disabled']

const iconButtonVariants = [
  { key: 'default' },
  { key: 'outline' },
  { key: 'transparent' },
  { key: 'error' },
  { key: 'errorOutline' },
]
const iconButtonStates = ['default', 'hover', 'focus', 'disabled']

const linkVariants = ['blue', 'green']
const linkStates = ['default', 'hover', 'selected', 'disabled']

const menuStates = ['default', 'hover', 'focus']

const groupItemStates = ['default', 'hover', 'selected', 'disabled']

/* ═══ Button grid frame — renders 7×4 grid inside a bordered frame ═══ */
function ButtonGridFrame({ size, showIcons = false }) {
  /* Figma grid measurements per size */
  const gridConfig = {
    lg: { colGap: 32, rowGap: 32, padding: '40px 40px 40px 40px', frameW: 970 },
    md: { colGap: 32, rowGap: 32, padding: '40px 40px 40px 40px', frameW: 970 },
    sm: { colGap: 32, rowGap: 32, padding: '40px 40px 40px 40px', frameW: 972 },
  }
  const cfg = gridConfig[size]
  const iconSize = 24

  return (
    <div style={{
      width: cfg.frameW,
      border: '1px solid var(--color-grey-100)',
      borderRadius: 'var(--radius-lg)',
      boxSizing: 'border-box',
    }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, auto)',
        columnGap: cfg.colGap,
        rowGap: cfg.rowGap,
        padding: cfg.padding,
      }}>
        {buttonVariants.map(({ key }) =>
          buttonStates.map((state) => (
            <Button
              key={`${key}-${state}`}
              variant={key}
              size={size}
              disabled={state === 'disabled'}
              _forceState={state !== 'disabled' ? state : undefined}
              iconLeft={showIcons ? <InfoIcon size={iconSize} color="currentColor" /> : undefined}
              iconRight={showIcons ? <InfoIcon size={iconSize} color="currentColor" /> : undefined}
            >
              Try for free
            </Button>
          ))
        )}
      </div>
    </div>
  )
}

/* ═══ Text button grid — 4 cols × 4 rows inside bordered frame ═══ */
function TextButtonGrid() {
  return (
    <div style={{
      border: '1px solid var(--color-grey-100)',
      borderRadius: 'var(--radius-lg)',
      boxSizing: 'border-box',
      display: 'inline-block',
    }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, auto)',
        columnGap: 32,
        rowGap: 32,
        padding: '40px 40px 40px 40px',
        justifyContent: 'start',
      }}>
        {textButtonStates.map((state) =>
          textButtonVariants.map((variant) => (
            <TextButton
              key={`${variant}-${state}`}
              variant={variant}
              disabled={state === 'disabled'}
              _forceState={state !== 'disabled' ? state : undefined}
              iconLeft={<DeleteIcon size={24} color="currentColor" />}
            >
              Link
            </TextButton>
          ))
        )}
      </div>
    </div>
  )
}

/* ═══ Icon button grid — 5 rows × 4 cols inside bordered frame ═══ */
function IconButtonGrid() {
  return (
    <div style={{
      border: '1px solid var(--color-grey-100)',
      borderRadius: 'var(--radius-lg)',
      boxSizing: 'border-box',
      display: 'inline-block',
    }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 36px)',
        columnGap: 35,
        rowGap: 20,
        padding: '40px 40px 40px 40px',
      }}>
        {iconButtonVariants.map(({ key }) =>
          iconButtonStates.map((state) => (
            <IconButton
              key={`${key}-${state}`}
              variant={key}
              disabled={state === 'disabled'}
              _forceState={state !== 'disabled' ? state : undefined}
              icon={<InfoIcon size={24} color="currentColor" />}
            />
          ))
        )}
      </div>
    </div>
  )
}

/* ═══ Menu button column — 3 states inside bordered frame ═══ */
function MenuButtonColumn() {
  return (
    <div style={{
      width: 56,
      height: 136,
      border: '1px solid var(--color-grey-100)',
      borderRadius: 'var(--radius-lg)',
      boxSizing: 'border-box',
      overflow: 'hidden',
    }}>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        padding: 16,
        alignItems: 'center',
      }}>
        {menuStates.map((state) => (
          <MenuButton key={state} _forceState={state} />
        ))}
      </div>
    </div>
  )
}

/* ═══ Link grid — 2 cols × 4 rows inside bordered frame ═══ */
function LinkGrid() {
  return (
    <div style={{
      border: '1px solid var(--color-grey-100)',
      borderRadius: 'var(--radius-lg)',
      boxSizing: 'border-box',
      display: 'inline-block',
    }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, auto)',
        columnGap: 32,
        rowGap: 32,
        padding: '40px 40px 40px 40px',
        justifyContent: 'start',
      }}>
        {linkStates.map((state) =>
          linkVariants.map((variant) => (
            <Link
              key={`${variant}-${state}`}
              variant={variant}
              disabled={state === 'disabled'}
              _forceState={state !== 'disabled' ? state : undefined}
              href="#"
              onClick={(e) => e.preventDefault()}
              iconLeft={<OpenInNewIcon size={24} color="currentColor" />}
              iconRight={<OpenInNewIcon size={24} color="currentColor" />}
            >
              Link
            </Link>
          ))
        )}
      </div>
    </div>
  )
}

/* ═══ Button Group Item states — 4 rows inside bordered frame ═══ */
function ButtonGroupItemGrid() {
  return (
    <div style={{
      border: '1px solid var(--color-grey-100)',
      borderRadius: 'var(--radius-lg)',
      boxSizing: 'border-box',
      display: 'inline-block',
    }}>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 32,
        padding: 40,
      }}>
        {groupItemStates.map((state) => (
          <ButtonGroupItem
            key={state}
            _forceState={state}
            disabled={state === 'disabled'}
            selected={state === 'selected'}
            icon={<AddCircleOutlineIcon size={24} color="currentColor" />}
          >
            Button Group
          </ButtonGroupItem>
        ))}
      </div>
    </div>
  )
}

/* ═══ Tab button states — 4 rows inside bordered frame ═══ */
function TabButtonGrid() {
  return (
    <div style={{
      border: '1px solid var(--color-grey-100)',
      borderRadius: 'var(--radius-lg)',
      boxSizing: 'border-box',
      display: 'inline-block',
    }}>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 32,
        padding: 40,
      }}>
        {groupItemStates.map((state) => (
          <TabButton
            key={state}
            _forceState={state}
            disabled={state === 'disabled'}
            selected={state === 'selected'}
            position="left"
          >
            Quick Analysis
          </TabButton>
        ))}
      </div>
    </div>
  )
}

/* ═══ Button Group assembled — 2 rows inside bordered frame ═══ */
function ButtonGroupAssembled() {
  return (
    <div style={{
      border: '1px solid var(--color-grey-100)',
      borderRadius: 'var(--radius-lg)',
      boxSizing: 'border-box',
      display: 'inline-block',
    }}>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 32,
        padding: 40,
      }}>
        {/* Button Group — 4 items with icon + text */}
        <ButtonGroup>
          <ButtonGroupItem icon={<AddCircleOutlineIcon size={24} color="currentColor" />}>
            Button Group
          </ButtonGroupItem>
          <ButtonGroupItem icon={<AddCircleOutlineIcon size={24} color="currentColor" />}>
            Button Group
          </ButtonGroupItem>
          <ButtonGroupItem icon={<AddCircleOutlineIcon size={24} color="currentColor" />}>
            Button Group
          </ButtonGroupItem>
          <ButtonGroupItem icon={<AddCircleOutlineIcon size={24} color="currentColor" />}>
            Button Group
          </ButtonGroupItem>
        </ButtonGroup>

        {/* Icon Group — 4 icon-only items */}
        <ButtonGroup style={{ width: 192 }}>
          <ButtonGroupItem icon={<AddCircleOutlineIcon size={24} color="currentColor" />} style={{ width: 48, padding: 12, gap: 0 }} />
          <ButtonGroupItem icon={<AddCircleOutlineIcon size={24} color="currentColor" />} style={{ width: 48, padding: 12, gap: 0 }} />
          <ButtonGroupItem icon={<AddCircleOutlineIcon size={24} color="currentColor" />} style={{ width: 48, padding: 12, gap: 0 }} />
          <ButtonGroupItem icon={<AddCircleOutlineIcon size={24} color="currentColor" />} style={{ width: 48, padding: 12, gap: 0 }} />
        </ButtonGroup>
      </div>
    </div>
  )
}

/* ═══ Section title — matches Figma h5 style ═══ */
const sectionTitleStyle = {
  fontFamily: 'var(--font-family)',
  fontWeight: 'var(--font-weight-bold)',
  fontSize: 'var(--font-size-h5)',
  lineHeight: 'var(--line-height-h5)',
  color: 'var(--color-grey-800)',
  margin: 0,
}

/* ═══ Divider — matches Figma Frame 127/128/129 ═══ */
function Divider() {
  return (
    <div style={{
      width: '100%',
      maxWidth: 2212,
      height: 1,
      backgroundColor: 'var(--color-grey-150)',
    }} />
  )
}

/* ═══ Main page ═══ */
export default function ButtonsDemo() {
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
          lineHeight: 'var(--line-height-body-s)',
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
          {'\u{1F446}\u{1F3FB} Buttons + \u{1F517} Link + \u{1F4DA} Button Group'}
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
          Buttons are actionable UI elements that allow users to initiate tasks, submit data, navigate, or trigger key flows. They represent the highest level of interaction priority on a screen and must be used with intention to guide user decisions.
        </p>
      </div>

      {/* ═══ Buttons 42 ═══ */}
      <div style={{ marginBottom: 40 }}>
        <div style={{ ...sectionTitleStyle, marginBottom: 36 }}>Buttons 42</div>
        <ButtonGridFrame size="lg" showIcons />
        <div style={{ marginTop: 31, paddingLeft: 52 }}>
          <GenAiButton icon={<SparkleIcon size={24} color="var(--color-grey-50)" />}>
            Analyze Market
          </GenAiButton>
        </div>
      </div>

      {/* ═══ Divider ═══ */}
      <div style={{ marginBottom: 40 }}>
        <Divider />
      </div>

      {/* ═══ Buttons 36 ═══ */}
      <div style={{ marginBottom: 40 }}>
        <div style={{ ...sectionTitleStyle, marginBottom: 36 }}>Buttons 36</div>
        <ButtonGridFrame size="md" />
      </div>

      {/* ═══ Divider ═══ */}
      <div style={{ marginBottom: 40 }}>
        <Divider />
      </div>

      {/* ═══ Buttons 30 + Text / Icon / Menu ═══ */}
      <div style={{ display: 'flex', gap: 48, alignItems: 'flex-start', marginBottom: 40 }}>
        {/* Left: Buttons 30 */}
        <div>
          <div style={{ ...sectionTitleStyle, marginBottom: 36 }}>Buttons 30</div>
          <ButtonGridFrame size="sm" />
        </div>

        {/* Right: Icon buttons + Menu button — stacked, aligned left */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 53, alignItems: 'flex-start', marginTop: 72 }}>
          <IconButtonGrid />
          <MenuButtonColumn />
        </div>
      </div>

      {/* ═══ Divider ═══ */}
      <div style={{ marginBottom: 40 }}>
        <Divider />
      </div>

      {/* ═══ Links ═══ */}
      <div style={{ marginBottom: 40 }}>
        <div style={{ ...sectionTitleStyle, marginBottom: 36 }}>Links</div>
        <div style={{ display: 'flex', gap: 53, alignItems: 'flex-start' }}>
          <TextButtonGrid />
          <LinkGrid />
        </div>
      </div>

      {/* ═══ Divider ═══ */}
      <div style={{ marginBottom: 40 }}>
        <Divider />
      </div>

      {/* ═══ Button Groups ═══ */}
      <div style={{ ...sectionTitleStyle, marginBottom: 36 }}>Button Groups</div>
      <div style={{ display: 'flex', gap: 54, alignItems: 'flex-start' }}>
        <ButtonGroupItemGrid />
        <TabButtonGrid />
        {/* Option Buttons */}
        <div style={{ display: 'flex' }}>
          <TabButton selected position="left">Quick Analysis</TabButton>
          <TabButton position="right">Detailed Analysis</TabButton>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 54, alignItems: 'flex-start', marginTop: 40 }}>
        <ButtonGroupAssembled />
      </div>
    </div>
  )
}
