const variantMap = {
  // Display
  'display-128': {
    tag: 'h1',
    fontSize: 'var(--font-size-display-128)',
    lineHeight: 'var(--line-height-display-128)',
    fontWeight: 'var(--font-weight-extrabold)',
    letterSpacing: 'var(--letter-spacing-display)',
  },
  'display-96': {
    tag: 'h1',
    fontSize: 'var(--font-size-display-96)',
    lineHeight: 'var(--line-height-display-96)',
    fontWeight: 'var(--font-weight-extrabold)',
    letterSpacing: 'var(--letter-spacing-display)',
  },
  'display-82': {
    tag: 'h1',
    fontSize: 'var(--font-size-display-82)',
    lineHeight: 'var(--line-height-display-82)',
    fontWeight: 'var(--font-weight-bold)',
    letterSpacing: 'var(--letter-spacing-display)',
  },

  // Headings
  h1: {
    tag: 'h1',
    fontSize: 'var(--font-size-h1)',
    lineHeight: 'var(--line-height-h1)',
    fontWeight: 'var(--font-weight-bold)',
    letterSpacing: 'var(--letter-spacing-display)',
  },
  h2: {
    tag: 'h2',
    fontSize: 'var(--font-size-h2)',
    lineHeight: 'var(--line-height-h2)',
    fontWeight: 'var(--font-weight-bold)',
    letterSpacing: 'var(--letter-spacing-heading)',
  },
  h3: {
    tag: 'h3',
    fontSize: 'var(--font-size-h3)',
    lineHeight: 'var(--line-height-h3)',
    fontWeight: 'var(--font-weight-semibold)',
    letterSpacing: 'var(--letter-spacing-heading)',
  },
  h4: {
    tag: 'h4',
    fontSize: 'var(--font-size-h4)',
    lineHeight: 'var(--line-height-h4)',
    fontWeight: 'var(--font-weight-semibold)',
    letterSpacing: 'var(--letter-spacing-heading)',
  },
  h5: {
    tag: 'h5',
    fontSize: 'var(--font-size-h5)',
    lineHeight: 'var(--line-height-h5)',
    fontWeight: 'var(--font-weight-semibold)',
    letterSpacing: 'var(--letter-spacing-heading)',
  },
  h6: {
    tag: 'h6',
    fontSize: 'var(--font-size-h6)',
    lineHeight: 'var(--line-height-h6)',
    fontWeight: 'var(--font-weight-medium)',
    letterSpacing: 'var(--letter-spacing-heading)',
  },

  // Body
  'body-xl': {
    tag: 'p',
    fontSize: 'var(--font-size-body-xl)',
    lineHeight: 'var(--line-height-body-xl)',
    fontWeight: 'var(--font-weight-regular)',
    letterSpacing: 'var(--letter-spacing-body)',
  },
  'body-l': {
    tag: 'p',
    fontSize: 'var(--font-size-body-l)',
    lineHeight: 'var(--line-height-body-l)',
    fontWeight: 'var(--font-weight-regular)',
    letterSpacing: 'var(--letter-spacing-body)',
  },
  'body-m': {
    tag: 'p',
    fontSize: 'var(--font-size-body-m)',
    lineHeight: 'var(--line-height-body-m)',
    fontWeight: 'var(--font-weight-regular)',
    letterSpacing: 'var(--letter-spacing-body)',
  },
  'body-s': {
    tag: 'p',
    fontSize: 'var(--font-size-body-s)',
    lineHeight: 'var(--line-height-body-s)',
    fontWeight: 'var(--font-weight-regular)',
    letterSpacing: 'var(--letter-spacing-body)',
  },
  'body-xs': {
    tag: 'p',
    fontSize: 'var(--font-size-body-xs)',
    lineHeight: 'var(--line-height-body-xs)',
    fontWeight: 'var(--font-weight-regular)',
    letterSpacing: 'var(--letter-spacing-body)',
  },

  // Caption & Footnote
  caption: {
    tag: 'span',
    fontSize: 'var(--font-size-caption)',
    lineHeight: 'var(--line-height-caption)',
    fontWeight: 'var(--font-weight-medium)',
    letterSpacing: 'var(--letter-spacing-body)',
    textTransform: 'uppercase',
  },
  footnote: {
    tag: 'span',
    fontSize: 'var(--font-size-footnote)',
    lineHeight: 'var(--line-height-footnote)',
    fontWeight: 'var(--font-weight-regular)',
    letterSpacing: 'var(--letter-spacing-body)',
  },
};

export default function Typography({
  variant = 'body-m',
  as,
  weight,
  color,
  children,
  style,
  ...props
}) {
  const config = variantMap[variant] || variantMap['body-m'];
  const Tag = as || config.tag;

  const computed = {
    fontFamily: 'var(--font-family)',
    fontSize: config.fontSize,
    lineHeight: config.lineHeight,
    fontWeight: weight ? `var(--font-weight-${weight})` : config.fontWeight,
    letterSpacing: config.letterSpacing,
    color: color || 'inherit',
    margin: 0,
    ...(config.textTransform && { textTransform: config.textTransform }),
    ...style,
  };

  return (
    <Tag style={computed} {...props}>
      {children}
    </Tag>
  );
}
