// The live site shows the construction page, except to someone who has the preview key.
// Visiting any address with ?preview=<key> shows the real site and remembers it in this
// browser; ?lock forgets it. Only the key's SHA-256 is kept here, so the key isn't in the
// repo or the bundle. This hides the site, it doesn't protect it: the code still ships.
// To change the key: printf %s 'new-key' | sha256sum
const KEY_HASH = '399bb22a53452533f0aa849e2b639b83f65d0965cbefdd23d1604ccd5dc996a5'
const STORAGE = 'preview'

const sha256 = async (text: string) => {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

/** Resolves true if this visitor may see the real site. Strips the key from the address bar. */
export async function previewUnlocked(): Promise<boolean> {
  const params = new URLSearchParams(location.search)
  const strip = (name: string) => {
    params.delete(name)
    const query = params.toString()
    history.replaceState(null, '', location.pathname + (query ? `?${query}` : '') + location.hash)
  }

  if (params.has('lock')) {
    localStorage.removeItem(STORAGE)
    strip('lock')
    return false
  }

  const key = params.get('preview')
  if (key !== null) {
    strip('preview')
    if ((await sha256(key)) === KEY_HASH) {
      localStorage.setItem(STORAGE, KEY_HASH)
      return true
    }
  }

  return localStorage.getItem(STORAGE) === KEY_HASH
}
