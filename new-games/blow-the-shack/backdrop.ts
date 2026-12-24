/**
 * iPhone Safari shows the page's own background behind its bars, above and below a game that fills the screen: white, around a dark picture.
 * This gives it the colour of the game. Call what it returns when the game closes.
 */
export function backdrop(color: string): () => void {
  const parts = [document.documentElement, document.body]
  const before = parts.map((el) => el.style.backgroundColor)
  // On a computer, the panel next to the picture is white
  if (window.innerWidth < 1024) for (const el of parts) el.style.backgroundColor = color
  return () => parts.forEach((el, i) => (el.style.backgroundColor = before[i]!))
}

const query = window.matchMedia('(min-width: 64rem), (orientation: landscape) and (max-height: 30rem)')
/** The picture is next to the buttons: on a computer, and on a phone on its side. The same rule as `lg` in `style.css`. */
export const isWide = () => query.matches
