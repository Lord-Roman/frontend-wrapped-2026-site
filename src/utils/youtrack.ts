export function makeYouTrackUrl(base: string, query: string): string {
  const url = new URL(base)
  if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) throw new Error('Некорректный адрес YouTrack')
  url.pathname = url.pathname.replace(/\/+$/, '').replace(/\/issues$/, '') + '/issues'
  url.search = ''
  url.hash = ''
  url.searchParams.set('q', query)
  return url.href
}
