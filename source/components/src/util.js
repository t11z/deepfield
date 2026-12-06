// React comes from the page (window.React 18); nothing is imported from a package.
export const React = window.React;
export const cx = (...parts) => parts.filter(Boolean).join(' ');
// size="compact" | "stage" pins one component to a register; without it the surrounding register decides
// (.ts-compact / .ts-stage, or the equivalent data-register attribute).
export const reg = (size) => (size === 'compact' ? 'ts-compact' : size === 'stage' ? 'ts-stage' : '');

export const TINTS = ['o', 'b', 'a', 'g', 'k', 'm'];
export const TintContext = React.createContext(null);
// The tint is the data-tint attribute; bundle.css maps it to accent and counter. A nested data-theme element re-declares accent,
// so components that pin a theme repeat the project tint on themselves with this.
export function useTint(own) {
  const inherited = React.useContext(TintContext), t = own || inherited;
  return TINTS.indexOf(t) >= 0 ? t : undefined;
}
