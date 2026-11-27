import { nextTick } from 'vue'
import type { Router } from 'vue-router'

/**
 * Transición entre páginas con la View Transitions API (Baseline 2025): el
 * navegador toma una foto de la página que sale, Vue pinta la nueva y las dos
 * se funden (estilos en global.scss). Sin soporte, la página cambia al instante.
 *
 * beforeResolve corre con la vista lazy ya descargada, así la foto "nueva" no
 * sale en blanco. El callback de la transición queda abierto hasta que Vue
 * pinta la ruta (afterEach + nextTick), que también llega si la navegación falla.
 */
export function installPageTransition(router: Router) {
  let painted: (() => void) | null = null

  router.beforeResolve((to, from) => {
    if (!document.startViewTransition) return
    if (!from.matched.length || to.path === from.path) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    return new Promise<void>((resolve) => {
      const transition = document.startViewTransition(
        () => new Promise<void>((done) => ((painted = done), resolve())),
      )
      // Foco al título de la página nueva: sin esto, quien navega con teclado
      // queda parado en un enlace que ya no existe.
      transition.finished.finally(() => {
        const heading = document.querySelector<HTMLElement>('main h1')
        if (!heading) return
        heading.tabIndex = -1
        heading.focus({ preventScroll: true })
      })
    })
  })

  router.afterEach(() => {
    nextTick(() => {
      painted?.()
      painted = null
    })
  })
}
