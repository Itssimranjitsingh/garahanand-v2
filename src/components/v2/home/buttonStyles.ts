const base =
  'inline-flex min-h-12 cursor-pointer items-center justify-center rounded-sm px-7 py-2 text-center text-lg font-medium transition-colors duration-300';

export const buttonStyles = {
  primary: `${base} bg-slate text-paper hover:bg-ink`,
  primaryDark: `${base} bg-gold-light text-ink hover:bg-paper`,
  outlineDark: `${base} border border-gold-light/60 text-gold-light hover:bg-gold-light/10`,
  outlineLight: `${base} border border-charcoal/30 text-charcoal hover:bg-charcoal/5`,
};
