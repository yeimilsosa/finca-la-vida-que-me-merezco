type P = { className?: string }
const base = (className = 'size-5') => ({ className, fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, viewBox: '0 0 24 24', 'aria-hidden': true })

export const WhatsAppIcon = ({ className = 'size-6' }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.17-1.5A9.93 9.93 0 1 0 12.04 2Zm0 18.1a8.18 8.18 0 0 1-4.17-1.14l-.3-.18-3.07.89.9-3-.2-.31a8.2 8.2 0 1 1 6.84 3.74Zm4.5-6.13c-.25-.12-1.46-.72-1.69-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.78.97-.15.16-.29.18-.54.06a6.73 6.73 0 0 1-3.32-2.9c-.25-.43.25-.4.71-1.33.08-.16.04-.3-.02-.43l-.76-1.83c-.2-.48-.4-.41-.56-.42h-.47a.9.9 0 0 0-.65.3 2.73 2.73 0 0 0-.85 2.03 4.74 4.74 0 0 0 1 2.52 10.85 10.85 0 0 0 4.16 3.67c1.55.67 2.16.73 2.93.61.48-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.15-1.17-.06-.1-.22-.17-.47-.29Z" />
  </svg>
)
export const InstagramIcon = ({ className }: P) => (
  <svg {...base(className)}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" fill="currentColor" /></svg>
)
export const FacebookIcon = ({ className }: P) => (
  <svg {...base(className)}><path d="M14 8h2.5V4.5H14A3.5 3.5 0 0 0 10.5 8v2.5H8V14h2.5v6.5H14V14h2.5l.5-3.5h-3V8.6c0-.33.27-.6.6-.6Z" /></svg>
)
export const MailIcon = ({ className }: P) => (
  <svg {...base(className)}><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7 8 6 8-6" /></svg>
)
export const PinIcon = ({ className }: P) => (
  <svg {...base(className)}><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" /><circle cx="12" cy="10" r="2.4" /></svg>
)
export const ArrowIcon = ({ className, dir = 'right' }: P & { dir?: 'right' | 'left' | 'down' }) => (
  <svg {...base(className)} style={{ transform: dir === 'left' ? 'rotate(180deg)' : dir === 'down' ? 'rotate(90deg)' : undefined }}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
)
export const CloseIcon = ({ className }: P) => (<svg {...base(className)}><path d="M6 6l12 12M18 6 6 18" /></svg>)
export const SoundIcon = ({ className, on }: P & { on: boolean }) => (
  <svg {...base(className)}>
    <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
    {on ? <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" /> : <path d="m16 9.5 5 5m0-5-5 5" />}
  </svg>
)
export const ExpandIcon = ({ className }: P) => (<svg {...base(className)}><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>)
/** Rama de guayacán: ornamento de la marca. */
export const Sprig = ({ className = 'h-6 w-24' }: P) => (
  <svg className={className} viewBox="0 0 120 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
    <path d="M2 12h116" strokeLinecap="round" />
    <path d="M60 12c-4-6-10-8-14-7 2 5 8 7 14 7Zm0 0c4-6 10-8 14-7-2 5-8 7-14 7Zm0 0c-3 5-8 7-12 6 2-4 7-6 12-6Zm0 0c3 5 8 7 12 6-2-4-7-6-12-6Z" fill="currentColor" fillOpacity=".25" />
    <circle cx="60" cy="12" r="2" fill="currentColor" />
  </svg>
)
