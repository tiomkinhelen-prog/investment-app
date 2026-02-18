import Typography from '../components/ui/Typography'

/* ---------- data ---------- */

const weights = [
  { key: 'extrabold', label: 'Extra Bold', num: '800' },
  { key: 'bold', label: 'Bold', num: '700' },
  { key: 'semibold', label: 'Semi Bold', num: '600' },
  { key: 'medium', label: 'Medium', num: '500' },
  { key: 'regular', label: 'Regular', num: '400' },
  { key: 'light', label: 'Light', num: '300' },
];

const displayVariants = [
  { variant: 'display-128', size: '128', lineHeight: '136', tracking: '-2%' },
  { variant: 'display-96', size: '96', lineHeight: '104', tracking: '-2%' },
  { variant: 'display-82', size: '82', lineHeight: '90', tracking: '-2%' },
];

const headingVariants = [
  { variant: 'h1', tag: 'H1', size: '64', lineHeight: '74', tracking: '-2%' },
  { variant: 'h2', tag: 'H2', size: '48', lineHeight: '60', tracking: '-1%' },
  { variant: 'h3', tag: 'H3', size: '40', lineHeight: '52', tracking: '-1%' },
  { variant: 'h4', tag: 'H4', size: '32', lineHeight: '40', tracking: '-1%' },
  { variant: 'h5', tag: 'H5', size: '28', lineHeight: '36', tracking: '-1%' },
  { variant: 'h6', tag: 'H6', size: '24', lineHeight: '32', tracking: '-1%' },
];

const bodyVariants = [
  { variant: 'body-xl', name: 'Body XL', size: '20', lineHeight: '28' },
  { variant: 'body-l', name: 'Body L', size: '18', lineHeight: '28' },
  { variant: 'body-m', name: 'Body M', size: '16', lineHeight: '24' },
  { variant: 'body-s', name: 'Body S', size: '14', lineHeight: '20' },
  { variant: 'body-xs', name: 'Body XS', size: '12', lineHeight: '18' },
];

const captionVariants = [
  { variant: 'caption', name: 'Caption', size: '12', lineHeight: '16', note: 'Uppercase' },
  { variant: 'footnote', name: 'Footnote', size: '8', lineHeight: '10' },
];

/* ---------- shared styles ---------- */

const container = {
  maxWidth: 1200,
  margin: '0 auto',
};

const section = (bg) => ({
  backgroundColor: bg || 'transparent',
  padding: 'var(--space-12) var(--space-10)',
});

const sectionInner = {
  maxWidth: 1200,
  margin: '0 auto',
};

const cardGrid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(4, 1fr)',
  gap: 'var(--space-4)',
};

/* ---------- sub-components ---------- */

function SectionTitle({ title, description }) {
  return (
    <div style={{ marginBottom: 'var(--space-8)' }}>
      <Typography variant="h3" as="h2" weight="extrabold" color="var(--color-green-700)">
        {title}
      </Typography>
      <Typography
        variant="body-m"
        as="p"
        weight="regular"
        color="var(--color-grey-600)"
        style={{ marginTop: 'var(--space-2)', maxWidth: 720 }}
      >
        {description}
      </Typography>
    </div>
  );
}

function VariantCard({ variant, label, sublabel, sampleText, weight = 'bold' }) {
  return (
    <div style={{
      backgroundColor: 'var(--color-white)',
      border: '1px solid var(--color-grey-150)',
      borderRadius: 'var(--radius-xl)',
      padding: 'var(--space-5)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)',
      overflow: 'hidden',
    }}>
      <div style={{
        minHeight: 64,
        display: 'flex',
        alignItems: 'flex-end',
      }}>
        <Typography
          variant={variant}
          as="span"
          weight={weight}
          color="var(--color-grey-800)"
          style={{ whiteSpace: 'nowrap' }}
        >
          {sampleText}
        </Typography>
      </div>

      <div style={{
        height: 1,
        backgroundColor: 'var(--color-grey-100)',
      }} />

      <div>
        <Typography variant="body-s" as="p" weight="semibold" color="var(--color-grey-800)">
          {label}
        </Typography>
        <Typography variant="body-xs" as="p" weight="regular" color="var(--color-grey-500)" style={{ marginTop: 2 }}>
          {sublabel}
        </Typography>
      </div>
    </div>
  );
}

function WeightRow({ variant, sampleText }) {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(6, 1fr)',
      gap: 'var(--space-2)',
      marginTop: 'var(--space-4)',
    }}>
      {weights.map((w) => (
        <div key={w.key} style={{
          backgroundColor: 'var(--color-white)',
          border: '1px solid var(--color-grey-150)',
          borderRadius: 'var(--radius-lg)',
          padding: 'var(--space-3) var(--space-3)',
          textAlign: 'center',
        }}>
          <Typography variant={variant} as="span" weight={w.key} color="var(--color-grey-800)">
            {sampleText}
          </Typography>
          <Typography
            variant="body-xs"
            as="p"
            weight="regular"
            color="var(--color-grey-400)"
            style={{ marginTop: 'var(--space-1)' }}
          >
            {w.label} ({w.num})
          </Typography>
        </div>
      ))}
    </div>
  );
}

/* ---------- page ---------- */

export default function TypographyPage() {
  return (
    <div>
      {/* Hero header */}
      <div style={{
        backgroundColor: 'var(--color-green-50)',
        borderTop: '6px solid var(--color-green-500)',
        borderRadius: '20px 20px 0 0',
        padding: 'var(--space-10) var(--space-10) var(--space-12)',
      }}>
        <div style={container}>
          <Typography variant="body-s" as="p" weight="bold" color="var(--color-green-700)">
            Investment 360 Design System
          </Typography>
          <Typography
            variant="h1"
            as="h1"
            weight="extrabold"
            color="var(--color-grey-800)"
            style={{ marginTop: 'var(--space-3)' }}
          >
            Typography
          </Typography>
          <Typography
            variant="body-l"
            as="p"
            weight="regular"
            color="var(--color-grey-700)"
            style={{ marginTop: 'var(--space-3)', maxWidth: 720 }}
          >
            Inter is the core font of our brand. It provides a neutral, contemporary
            look that scales beautifully from small interface labels to large hero
            headlines. Its geometric shapes and balanced letterforms create a feeling
            of confidence and clarity.
          </Typography>
        </div>
      </div>

      {/* Font weights overview */}
      <div style={section('var(--color-white)')}>
        <div style={sectionInner}>
          <SectionTitle
            title="Font Weights"
            description="Six weight levels from Light (300) to Extra Bold (800) provide precise typographic control across every context."
          />
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(6, 1fr)',
            gap: 'var(--space-3)',
          }}>
            {weights.map((w) => (
              <div key={w.key} style={{
                backgroundColor: 'var(--color-grey-50)',
                borderRadius: 'var(--radius-xl)',
                padding: 'var(--space-5) var(--space-4)',
                textAlign: 'center',
              }}>
                <Typography variant="h2" as="span" weight={w.key} color="var(--color-grey-800)">
                  Aa
                </Typography>
                <Typography variant="body-s" as="p" weight="medium" color="var(--color-grey-700)" style={{ marginTop: 'var(--space-2)' }}>
                  {w.label}
                </Typography>
                <Typography variant="body-xs" as="p" weight="regular" color="var(--color-grey-400)">
                  {w.num}
                </Typography>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Display */}
      <div style={section('var(--color-grey-50)')}>
        <div style={sectionInner}>
          <SectionTitle
            title="Display"
            description="Used for big, expressive, attention-grabbing text. Large banners, hero titles, and section headers."
          />
          <div style={cardGrid}>
            {displayVariants.map((d) => (
              <VariantCard
                key={d.variant}
                variant={d.variant}
                label={`Display ${d.size}`}
                sublabel={`${d.size}px / ${d.lineHeight}px / ${d.tracking}`}
                sampleText="Ag"
              />
            ))}
          </div>
          <WeightRow variant="display-82" sampleText="Display" />
        </div>
      </div>

      {/* Headings */}
      <div style={section('var(--color-white)')}>
        <div style={sectionInner}>
          <SectionTitle
            title="Headings"
            description="Headings structure pages, separate sections, introduce content areas, and guide users through hierarchy."
          />
          <div style={cardGrid}>
            {headingVariants.map((h) => (
              <VariantCard
                key={h.variant}
                variant={h.variant}
                label={`${h.tag} — Heading`}
                sublabel={`${h.size}px / ${h.lineHeight}px / ${h.tracking}`}
                sampleText={`${h.tag}`}
              />
            ))}
          </div>
          <WeightRow variant="h4" sampleText="Heading" />
        </div>
      </div>

      {/* Body */}
      <div style={section('var(--color-grey-50)')}>
        <div style={sectionInner}>
          <SectionTitle
            title="Body"
            description="Body text for paragraphs, descriptions, explanations, and long-form content that supports the headings."
          />
          <div style={cardGrid}>
            {bodyVariants.map((b) => (
              <VariantCard
                key={b.variant}
                variant={b.variant}
                label={b.name}
                sublabel={`${b.size}px / ${b.lineHeight}px`}
                sampleText="The quick brown fox jumps over the lazy dog"
                weight="regular"
              />
            ))}
          </div>
          <WeightRow variant="body-m" sampleText="Body text sample" />
        </div>
      </div>

      {/* Caption & Footnote */}
      <div style={section('var(--color-white)')}>
        <div style={sectionInner}>
          <SectionTitle
            title="Caption & Footnote"
            description="Small supporting text for labels, metadata, helper notes, disclaimers, legal notices, and low-priority information."
          />
          <div style={cardGrid}>
            {captionVariants.map((c) => (
              <VariantCard
                key={c.variant}
                variant={c.variant}
                label={c.name}
                sublabel={`${c.size}px / ${c.lineHeight}px${c.note ? ` / ${c.note}` : ''}`}
                sampleText={c.name === 'Caption' ? 'CAPTION LABEL' : 'Footnote text'}
                weight="medium"
              />
            ))}
          </div>
          <WeightRow variant="caption" sampleText="Caption" />
        </div>
      </div>
    </div>
  );
}
