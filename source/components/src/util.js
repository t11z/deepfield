// React comes from the page (window.React 18); nothing is imported from a package.
export const React = window.React;
export const cx = (...parts) => parts.filter(Boolean).join(' ');
// size="compact" | "stage" pins one component to a register; without it the surrounding .ts-compact / .ts-stage decides.
export const reg = (size) => (size === 'compact' ? 'ts-compact' : size === 'stage' ? 'ts-stage' : '');

export const TINTS = ['o', 'b', 'a', 'g', 'k', 'm'];
export const TintContext = React.createContext(null);
export function tintStyle(tint) {
  if (!tint || TINTS.indexOf(tint) < 0) return undefined;
  return { '--accent': 'var(--tint-' + tint + ')', '--counter': 'gkm'.indexOf(tint) >= 0 ? 'var(--tint-o)' : 'var(--tint-k)' };
}
// A nested data-theme element re-declares accent; components that pin a theme re-apply the project tint with this.
export function useTintStyle(own) {
  const inherited = React.useContext(TintContext);
  return tintStyle(own || inherited);
}
