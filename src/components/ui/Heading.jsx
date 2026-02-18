const levelStyles = {
  1: { fontSize: 'var(--font-size-3xl)', fontWeight: 'var(--font-weight-bold)', lineHeight: 'var(--line-height-tight)' },
  2: { fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', lineHeight: 'var(--line-height-tight)' },
  3: { fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-semibold)', lineHeight: 'var(--line-height-snug)' },
  4: { fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', lineHeight: 'var(--line-height-snug)' },
  5: { fontSize: 'var(--font-size-md)', fontWeight: 'var(--font-weight-semibold)', lineHeight: 'var(--line-height-normal)' },
};

export default function Heading({
  level = 1,
  children,
  color = 'var(--color-grey-800)',
  style,
  ...props
}) {
  const Tag = `h${level}`;
  const base = {
    fontFamily: 'var(--font-family)',
    color,
    letterSpacing: level <= 2 ? 'var(--letter-spacing-tight)' : 'var(--letter-spacing-normal)',
    ...levelStyles[level],
    ...style,
  };

  return (
    <Tag style={base} {...props}>
      {children}
    </Tag>
  );
}
