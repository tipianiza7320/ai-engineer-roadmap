import '@testing-library/jest-dom/vitest'
import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'

// jsdom has no <dialog> modal API; the shell's phone drawer needs these.
if (typeof HTMLDialogElement !== 'undefined' && !HTMLDialogElement.prototype.showModal) {
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute('open', '')
  }
  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute('open')
  }
}

// jsdom does not implement scrolling; React Router's ScrollRestoration calls it.
window.scrollTo = () => {}

afterEach(() => {
  cleanup()
  localStorage.clear()
})
