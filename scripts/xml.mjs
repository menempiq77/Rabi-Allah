export function escapeXml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

export function metadataDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return undefined
  const date = new Date(value)
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== value) return undefined
  return value > new Date().toISOString().slice(0, 10) ? undefined : value
}
