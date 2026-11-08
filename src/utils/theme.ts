// Subtle warm tile: dark tint, orange-family icon colour (hue varies a little per key).
export const tileStyle = (key: string) => {
  let h = 0; for (const c of key) h = (h * 31 + c.charCodeAt(0)) % 30
  const hue = 14 + h
  return { background: `hsl(${hue} 95% 55% / .15)`, color: `hsl(${hue} 95% 58%)`, border: `1px solid hsl(${hue} 95% 55% / .3)` }
}
