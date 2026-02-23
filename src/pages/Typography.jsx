import Typography from '../components/ui/Typography'

/* ---------- data ---------- */

const weights = [
  { key: 'extrabold', label: 'Extra Bold' },
  { key: 'bold', label: 'Bold' },
  { key: 'semibold', label: 'Semi Bold' },
  { key: 'medium', label: 'Medium' },
  { key: 'regular', label: 'Regular' },
  { key: 'light', label: 'Light' },
];

const displayRows = [
  { variant: 'display-128', spec: 'Size: 128 / Line-height: 136 / Letter spacing: -2%', text: 'Display' },
  { variant: 'display-96', spec: 'Size: 96 / Line-height: 104 / Letter spacing: -2%', text: 'Display' },
  { variant: 'display-82', spec: 'Size: 82 / Line-height: 90 / Letter spacing: -2%', text: 'Display' },
];

const headingRows = [
  { variant: 'h1', spec: 'Size: 64 / Line-height: 74 / Letter spacing: -2%', text: 'H1 - Heading' },
  { variant: 'h2', spec: 'Size: 48 / Line-height: 60 / Letter spacing: -1%', text: 'H2 - Heading' },
  { variant: 'h3', spec: 'Size: 40 / Line-height: 52 / Letter spacing: -1%', text: 'H3 - Heading' },
  { variant: 'h4', spec: 'Size: 32 / Line-height: 40 / Letter spacing: -1%', text: 'H4 - Heading' },
  { variant: 'h5', spec: 'Size: 28 / Line-height: 36 / Letter spacing: -1%', text: 'H5 - Heading' },
  { variant: 'h6', spec: 'Size: 24 / Line-height: 32 / Letter spacing: -1%', text: 'H6 - Heading' },
];

const bodyRows = [
  { variant: 'body-xl', spec: 'Size: 20 / Line-height: 28', text: 'Body XL' },
  { variant: 'body-l', spec: 'Size: 18 / Line-height: 28', text: 'Body L' },
  { variant: 'body-m', spec: 'Size: 16 / Line-height: 24', text: 'Body M' },
  { variant: 'body-s', spec: 'Size: 14 / Line-height: 20', text: 'Body S' },
  { variant: 'body-xs', spec: 'Size: 12 / Line-height: 18', text: 'Body XS' },
];

const captionRows = [
  { variant: 'caption', spec: 'Size: 12 / Line-height: 16', text: 'Caption 12' },
  { variant: 'footnote', spec: 'Size: 8 / Line-height: 10', text: 'Footnote 8' },
];

/* ---------- sub-components ---------- */

function SpecRow({ variant, spec, text }) {
  return (
    <div style={{ marginBottom: 'var(--space-8)' }}>
      {/* Spec label */}
      <Typography variant="body-s" as="p" weight="medium" color="var(--color-grey-800)">
        {spec}
      </Typography>

      {/* Divider */}
      <div style={{
        height: 1,
        backgroundColor: 'var(--color-grey-300)',
        marginTop: 'var(--space-2)',
        marginBottom: 'var(--space-4)',
      }} />

      {/* 6 weight samples */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(6, 1fr)',
        gap: 'var(--space-2)',
      }}>
        {weights.map((w) => (
          <Typography
            key={w.key}
            variant={variant}
            as="span"
            weight={w.key}
            color="var(--color-grey-800)"
          >
            {text}
          </Typography>
        ))}
      </div>
    </div>
  );
}

function SectionTitle({ title, description }) {
  return (
    <div style={{ marginBottom: 'var(--space-6)' }}>
      <Typography variant="h1" as="h2" weight="extrabold" color="var(--color-green-700)">
        {title}
      </Typography>
      <Typography
        variant="h6"
        as="p"
        weight="regular"
        color="var(--color-grey-700)"
        style={{ marginTop: 'var(--space-2)', maxWidth: 800 }}
      >
        {description}
      </Typography>
    </div>
  );
}

/* ---------- page ---------- */

export default function TypographyPage() {
  return (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>

      {/* ── Header (green bar) ── */}
      <div style={{
        backgroundColor: 'var(--color-green-50)',
        borderTop: '14px solid var(--color-green-500)',
        borderRadius: '20px 20px 0 0',
        padding: 'var(--space-10) var(--space-10) var(--space-12)',
        marginBottom: 'var(--space-12)',
      }}>
        <Typography variant="h6" as="p" weight="bold" color="var(--color-grey-800)">
          Investment 360
        </Typography>
        <Typography
          variant="display-82"
          as="h1"
          weight="bold"
          color="var(--color-grey-800)"
          style={{ marginTop: 'var(--space-4)' }}
        >
          Typography
        </Typography>
        <Typography
          variant="h6"
          as="p"
          weight="regular"
          color="var(--color-grey-700)"
          style={{ marginTop: 'var(--space-3)', maxWidth: 800 }}
        >
          Inter is the core font of our brand. It provides a neutral, contemporary
          look that scales beautifully from small interface labels to large hero
          headlines. Its geometric shapes and balanced letterforms create a feeling
          of confidence and clarity essential for financial and real-estate
          investment experiences.
        </Typography>
      </div>

      {/* ── Display ── */}
      <section style={{ marginBottom: 'var(--space-12)' }}>
        <SectionTitle
          title="Display"
          description="Used when the font is big, expressive, attention-grabbing. Example: large banners, hero titles, section headers."
        />
        {displayRows.map((row) => (
          <SpecRow key={row.variant} {...row} />
        ))}
      </section>

      {/* ── Heading ── */}
      <section style={{ marginBottom: 'var(--space-12)' }}>
        <SectionTitle
          title="Heading"
          description="Headings are used to structure pages, separate sections, introduce content areas, and guide users through hierarchy in both product screens and marketing pages."
        />
        {headingRows.map((row) => (
          <SpecRow key={row.variant} {...row} />
        ))}
      </section>

      {/* ── Body (grey background) ── */}
      <section style={{
        backgroundColor: 'var(--color-grey-50)',
        borderRadius: 'var(--radius-xl)',
        padding: 'var(--space-10)',
        marginBottom: 'var(--space-12)',
      }}>
        <SectionTitle
          title="Body"
          description="Body text is used for all main paragraphs, descriptions, explanations, and any long-form content that supports the headings throughout the interface."
        />
        {bodyRows.map((row) => (
          <SpecRow key={row.variant} {...row} />
        ))}
      </section>

      {/* ── Caption & Footnote (grey background) ── */}
      <section style={{
        backgroundColor: 'var(--color-grey-50)',
        borderRadius: 'var(--radius-xl)',
        padding: 'var(--space-10)',
        marginBottom: 'var(--space-12)',
      }}>
        <SectionTitle
          title="Caption &amp; Footnote"
          description="Caption is used for small supporting text such as labels, metadata, helper notes, and subtle secondary information. Footnote is used for disclaimers, legal notices, fine print, and low-priority information that must remain accessible but not visually dominant."
        />
        {captionRows.map((row) => (
          <SpecRow key={row.variant} {...row} />
        ))}
      </section>

    </div>
  );
}
