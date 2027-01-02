// Pergantian tema: warna baru menyapu diagonal dari sudut kanan atas ke sudut kiri bawah.
// Gaya dan keyframes ada di animations.css.
export function playThemeTransition(apply) {
  const root = document.documentElement
  // Browser lama atau mode "kurangi animasi": langsung berganti.
  if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return apply()
  if (root.classList.contains('theme-switching')) return

  // Selama berganti, animasi lain dijeda supaya tampilan lama dan baru tetap sejajar.
  root.classList.add('theme-switching')
  const done = () => root.classList.remove('theme-switching')
  document.startViewTransition(apply).finished.then(done, done)
}
