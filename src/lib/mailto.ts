export function buildMailto(to: string, subject: string, body: string) {
  const params = new URLSearchParams({ subject, body })
  return `mailto:${to}?${params.toString()}`
}
