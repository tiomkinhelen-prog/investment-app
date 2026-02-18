const variantStyles = {
  default: {
    color: 'var(--color-blue-500)',
    textDecoration: 'none',
  },
  underline: {
    color: 'var(--color-blue-500)',
    textDecoration: 'underline',
  },
  subtle: {
    color: 'var(--color-grey-600)',
    textDecoration: 'none',
  },
  success: {
    color: 'var(--color-green-700)',
    textDecoration: 'none',
  },
  danger: {
    color: 'var(--color-red-600)',
    textDecoration: 'none',
  },
};

const sizeStyles = {
  sm: { fontSize: 'var(--font-size-sm)' },
  md: { fontSize: 'var(--font-size-base)' },
  lg: { fontSize: 'var(--font-size-md)' },
};

export default function Link({
  children,
  variant = 'default',
  size = 'md',
  href = '#',
  style,
  ...props
}) {
  const base = {
    fontFamily: 'var(--font-family)',
    fontWeight: 'var(--font-weight-medium)',
    cursor: 'pointer',
    transition: 'opacity 0.15s',
    ...sizeStyles[size],
    ...variantStyles[variant],
    ...style,
  };

  return (
    <a href={href} style={base} {...props}>
      {children}
    </a>
  );
}
