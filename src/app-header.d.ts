import type { DetailedHTMLProps, HTMLAttributes } from 'react'

type AppHeaderAttributes = Partial<
  Record<'app-title' | 'accent' | 'logo' | 'home' | 'about' | 'download' | 'contact' | 'share-url' | 'text-key' | 'text-target', string>
>

declare global {
  interface Window {
    /** From src/vendor/app-header.js, the shared header in app-skins. */
    AppBack?: { overlay(close: () => void): void; done(): void }
  }
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'app-header': DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & AppHeaderAttributes
    }
  }
}
