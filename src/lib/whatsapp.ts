import { site } from '../config/site'

/**
 * Enlace de WhatsApp (wa.me): en el celular abre la aplicación y en el computador WhatsApp Web.
 * Sin mensaje usa el mensaje general de la finca. Sin número configurado, WhatsApp deja elegir el chat.
 */
export function waLink(message: string = site.whatsappMessage): string {
  const text = message ? `text=${encodeURIComponent(message)}` : ''
  const number = site.whatsapp.replace(/\D/g, '')
  return number ? `https://wa.me/${number}${text ? `?${text}` : ''}` : `https://wa.me/${text ? `?${text}` : ''}`
}

/**
 * ¿La página está dentro de un marco (iframe), como en una vista previa?
 * WhatsApp no deja abrirse dentro de otra página («api.whatsapp.com ha rechazado la conexión»), y en
 * un marco protegido las pestañas nuevas pueden quedar bloqueadas. Ahí los enlaces van sin target y
 * el visor los abre fuera del marco.
 */
export const inFrame = (() => {
  try {
    return window.self !== window.top
  } catch {
    return true
  }
})()

/** Atributos para enlaces externos: pestaña nueva en el sitio normal; enlace simple dentro de un marco. */
export const ext = inFrame ? {} : { target: '_blank', rel: 'noopener' }

/** Abre WhatsApp en otra pestaña. Devuelve false si no se pudo (se muestra entonces un botón con el enlace). */
export function openWhatsApp(message: string): boolean {
  if (inFrame) return false
  try {
    // Sin 'noopener' en las opciones: con él, window.open siempre devuelve null y no se sabría si abrió.
    const w = window.open(waLink(message), '_blank')
    if (w) w.opener = null
    return w !== null
  } catch {
    return false
  }
}

export const formatDate = (iso: string) =>
  iso ? new Date(`${iso}T12:00:00`).toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : ''
