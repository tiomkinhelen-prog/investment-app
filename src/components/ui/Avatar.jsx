const sizeMap = {
  sm: 32,
  md: 40,
  lg: 56,
  xl: 72,
};

const fontSizeMap = {
  sm: 'var(--font-size-sm)',
  md: 'var(--font-size-base)',
  lg: 'var(--font-size-lg)',
  xl: 'var(--font-size-xl)',
};

function getInitials(name) {
  return name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export default function Avatar({
  name,
  src,
  size = 'md',
  color = 'var(--color-green-600)',
  style,
  ...props
}) {
  const px = sizeMap[size] || sizeMap.md;

  const base = {
    width: px,
    height: px,
    borderRadius: 'var(--radius-full)',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    overflow: 'hidden',
    backgroundColor: color,
    color: 'var(--color-white)',
    fontFamily: 'var(--font-family)',
    fontWeight: 'var(--font-weight-semibold)',
    fontSize: fontSizeMap[size] || fontSizeMap.md,
    lineHeight: 1,
    ...style,
  };

  if (src) {
    return (
      <div style={base} {...props}>
        <img
          src={src}
          alt={name || ''}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
    );
  }

  return (
    <div style={base} {...props}>
      {name ? getInitials(name) : '?'}
    </div>
  );
}
