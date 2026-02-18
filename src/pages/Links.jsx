import Heading from '../components/ui/Heading'
import Link from '../components/ui/Link'

export default function Links() {
  return (
    <div>
      <Heading level={2}>Links</Heading>
      <p style={{ color: 'var(--color-grey-600)', marginBottom: 'var(--space-8)', fontSize: 'var(--font-size-base)' }}>
        Link component variants built on color tokens.
      </p>

      <Heading level={4} style={{ marginBottom: 'var(--space-3)' }}>Variants</Heading>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', marginBottom: 'var(--space-8)' }}>
        {['default', 'underline', 'subtle', 'success', 'danger'].map((v) => (
          <div key={v} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
            <span style={{ width: 90, fontSize: 'var(--font-size-sm)', color: 'var(--color-grey-500)' }}>{v}</span>
            <Link variant={v} href="#" onClick={(e) => e.preventDefault()}>
              Click here to learn more
            </Link>
          </div>
        ))}
      </div>

      <Heading level={4} style={{ marginBottom: 'var(--space-3)' }}>Sizes</Heading>
      <div style={{ display: 'flex', gap: 'var(--space-6)', alignItems: 'baseline', marginBottom: 'var(--space-8)' }}>
        {['sm', 'md', 'lg'].map((s) => (
          <Link key={s} size={s} href="#" onClick={(e) => e.preventDefault()}>
            Size {s}
          </Link>
        ))}
      </div>

      <Heading level={4} style={{ marginBottom: 'var(--space-3)' }}>Inline usage</Heading>
      <p style={{ fontSize: 'var(--font-size-md)', lineHeight: 'var(--line-height-relaxed)', maxWidth: 560, color: 'var(--color-grey-700)' }}>
        Your portfolio grew by{' '}
        <Link variant="success" href="#" onClick={(e) => e.preventDefault()}>+12.4%</Link>{' '}
        this quarter. Review the{' '}
        <Link variant="underline" href="#" onClick={(e) => e.preventDefault()}>detailed report</Link>{' '}
        or{' '}
        <Link variant="underline" href="#" onClick={(e) => e.preventDefault()}>contact your advisor</Link>.
      </p>
    </div>
  );
}
