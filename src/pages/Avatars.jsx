import Heading from '../components/ui/Heading'
import Avatar from '../components/ui/Avatar'

const people = [
  { name: 'Anna Müller' },
  { name: 'James Chen' },
  { name: 'Sofia Garcia' },
  { name: 'Oleg Petrov' },
];

const colorOptions = [
  { label: 'Green', color: 'var(--color-green-600)' },
  { label: 'Blue', color: 'var(--color-blue-500)' },
  { label: 'Red', color: 'var(--color-red-500)' },
  { label: 'Purple', color: 'var(--color-purple-500)' },
  { label: 'Orange', color: 'var(--color-orange-500)' },
  { label: 'Grey', color: 'var(--color-grey-600)' },
];

export default function Avatars() {
  return (
    <div>
      <Heading level={2}>Avatars</Heading>
      <p style={{ color: 'var(--color-grey-600)', marginBottom: 'var(--space-8)', fontSize: 'var(--font-size-base)' }}>
        Avatar component with initials fallback, using color tokens.
      </p>

      <Heading level={4} style={{ marginBottom: 'var(--space-3)' }}>Sizes</Heading>
      <div style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'center', marginBottom: 'var(--space-8)' }}>
        {['sm', 'md', 'lg', 'xl'].map((s) => (
          <div key={s} style={{ textAlign: 'center' }}>
            <Avatar name="Anna Müller" size={s} />
            <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-grey-500)', marginTop: 'var(--space-1)' }}>{s}</div>
          </div>
        ))}
      </div>

      <Heading level={4} style={{ marginBottom: 'var(--space-3)' }}>Colors</Heading>
      <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap', marginBottom: 'var(--space-8)' }}>
        {colorOptions.map(({ label, color }) => (
          <div key={label} style={{ textAlign: 'center' }}>
            <Avatar name={label + ' User'} color={color} size="lg" />
            <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-grey-500)', marginTop: 'var(--space-1)' }}>{label}</div>
          </div>
        ))}
      </div>

      <Heading level={4} style={{ marginBottom: 'var(--space-3)' }}>Group</Heading>
      <div style={{ display: 'flex' }}>
        {people.map((p, i) => (
          <div key={p.name} style={{ marginLeft: i > 0 ? -10 : 0 }}>
            <Avatar
              name={p.name}
              size="md"
              color={colorOptions[i % colorOptions.length].color}
              style={{ border: '2px solid var(--color-white)' }}
            />
          </div>
        ))}
      </div>

      <Heading level={4} style={{ marginTop: 'var(--space-8)', marginBottom: 'var(--space-3)' }}>No name (fallback)</Heading>
      <Avatar size="lg" color="var(--color-grey-400)" />
    </div>
  );
}
