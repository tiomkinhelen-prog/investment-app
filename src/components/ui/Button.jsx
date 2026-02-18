const variantStyles = {
  primary: {
    backgroundColor: 'var(--color-green-600)',
    color: 'var(--color-white)',
    border: 'none',
  },
  secondary: {
    backgroundColor: 'var(--color-blue-500)',
    color: 'var(--color-white)',
    border: 'none',
  },
  danger: {
    backgroundColor: 'var(--color-red-500)',
    color: 'var(--color-white)',
    border: 'none',
  },
  warning: {
    backgroundColor: 'var(--color-yellow-500)',
    color: 'var(--color-yellow-800)',
    border: 'none',
  },
  outline: {
    backgroundColor: 'transparent',
    color: 'var(--color-green-700)',
    border: '1.5px solid var(--color-green-600)',
  },
  ghost: {
    backgroundColor: 'transparent',
    color: 'var(--color-grey-700)',
    border: 'none',
  },
};

const sizeStyles = {
  sm: { padding: 'var(--space-1) var(--space-3)', fontSize: 'var(--font-size-sm)' },
  md: { padding: 'var(--space-2) var(--space-5)', fontSize: 'var(--font-size-base)' },
  lg: { padding: 'var(--space-3) var(--space-8)', fontSize: 'var(--font-size-md)' },
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  style,
  ...props
}) {
  const base = {
    fontFamily: 'var(--font-family)',
    fontWeight: 'var(--font-weight-semibold)',
    borderRadius: 'var(--radius-lg)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'opacity 0.15s, background-color 0.15s',
    lineHeight: 'var(--line-height-normal)',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'var(--space-2)',
    ...sizeStyles[size],
    ...(disabled
      ? { backgroundColor: 'var(--color-grey-200)', color: 'var(--color-grey-400)', border: 'none' }
      : variantStyles[variant]),
    ...style,
  };

  return (
    <button style={base} disabled={disabled} {...props}>
      {children}
    </button>
  );
}
