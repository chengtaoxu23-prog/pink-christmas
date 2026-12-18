/**
 * The gesture engine ships optional MediaPipe usage telemetry that would post
 * to Google after a while. Everything this gift needs is self-hosted, so the
 * page deliberately refuses every cross-origin fetch. Blocking here (and via
 * the Content-Security-Policy in index.html) keeps the "nothing leaves your
 * device" promise strict, while the same-origin model/WASM requests still work.
 */
export function installSameOriginFetchGuard() {
  if (typeof window === 'undefined' || typeof window.fetch !== 'function') return;

  const nativeFetch = window.fetch.bind(window);
  window.fetch = (input, init) => {
    try {
      const rawUrl =
        typeof input === 'string'
          ? input
          : input instanceof URL
            ? input.href
            : input?.url;
      if (rawUrl) {
        const url = new URL(rawUrl, document.baseURI);
        if ((url.protocol === 'http:' || url.protocol === 'https:') && url.origin !== window.location.origin) {
          // Pretend the optional analytics endpoint answered so the library
          // does not log failures or queue retries we do not want.
          return Promise.resolve(
            new Response(new Uint8Array(0), {
              status: 200,
              headers: { 'Content-Type': 'application/octet-stream' },
            }),
          );
        }
      }
    } catch {
      // Malformed or opaque URLs fall through to the browser's normal fetch.
    }
    return nativeFetch(input, init);
  };
}
