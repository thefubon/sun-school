const assetVersion =
  process.env.NEXT_PUBLIC_ASSET_VERSION ??
  (process.env.NODE_ENV === 'development' ? 'dev' : '1')

/** Append cache-busting query to local /assets paths so replaced files show up after deploy. */
export function assetUrl(path: string): string {
  if (!path.startsWith('/assets/')) return path

  const url = new URL(path, 'http://local')
  url.searchParams.set('v', assetVersion)
  return `${url.pathname}${url.search}`
}
