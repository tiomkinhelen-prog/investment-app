import Heading from '../components/ui/Heading'
import Button from '../components/ui/Button'

export default function Buttons() {
  return (
    <div>
      <Heading level={2}>Buttons</Heading>
      <p style={{ color: 'var(--color-grey-600)', marginBottom: 'var(--space-8)', fontSize: 'var(--font-size-base)' }}>
        Button component variants using color tokens from the Colors page.
      </p>

      <Heading level={4} style={{ marginBottom: 'var(--space-3)' }}>Variants</Heading>
      <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap', marginBottom: 'var(--space-8)' }}>
        {['primary', 'secondary', 'danger', 'warning', 'outline', 'ghost'].map((v) => (
          <Button key={v} variant={v}>{v.charAt(0).toUpperCase() + v.slice(1)}</Button>
        ))}
      </div>

      <Heading level={4} style={{ marginBottom: 'var(--space-3)' }}>Sizes</Heading>
      <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center', marginBottom: 'var(--space-8)' }}>
        {['sm', 'md', 'lg'].map((s) => (
          <Button key={s} size={s}>Size {s}</Button>
        ))}
      </div>

      <Heading level={4} style={{ marginBottom: 'var(--space-3)' }}>Disabled</Heading>
      <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center', marginBottom: 'var(--space-8)' }}>
        <Button disabled>Disabled</Button>
        <Button variant="outline" disabled>Disabled</Button>
      </div>

      <Heading level={4} style={{ marginBottom: 'var(--space-3)' }}>On colored backgrounds</Heading>
      <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
        {[
          { bg: '--color-green-50' },
          { bg: '--color-blue-50', variant: 'secondary' },
          { bg: '--color-red-50', variant: 'danger' },
          { bg: '--color-grey-100', variant: 'ghost' },
        ].map(({ bg, variant }) => (
          <div key={bg} style={{ backgroundColor: `var(${bg})`, borderRadius: 'var(--radius-lg)', padding: 'var(--space-5)' }}>
            <Button variant={variant || 'primary'}>Action</Button>
          </div>
        ))}
      </div>
    </div>
  );
}
