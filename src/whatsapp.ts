export function getWhatsAppUrl(value: unknown): string | null {
  if (typeof value !== 'string') return null

  try {
    const url = new URL(value.trim())
    if (url.origin !== 'https://wa.me' || url.username || url.password) return null

    const phone = /^\/([1-9][0-9]{7,14})\/?$/.exec(url.pathname)?.[1]
    if (!phone) return null

    const target = new URL('https://wa.me/' + phone)
    const text = url.searchParams.get('text')
    if (text) target.searchParams.set('text', text)
    return target.href
  } catch {
    return null
  }
}
