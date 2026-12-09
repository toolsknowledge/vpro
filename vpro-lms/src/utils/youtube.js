const ID_PATTERN = /^[\w-]{11}$/;

/** Extracts the 11-character video id from youtu.be / youtube.com / embed URLs. */
export function getYouTubeId(url = '') {
  try {
    const u = new URL(url);
    if (u.hostname === 'youtu.be') return u.pathname.slice(1).split('/')[0];
    if (u.searchParams.get('v')) return u.searchParams.get('v');
    const m = u.pathname.match(/\/(embed|shorts)\/([\w-]{11})/);
    if (m) return m[2];
  } catch {
    if (ID_PATTERN.test(url)) return url;
  }
  return '';
}

/** Privacy-enhanced embed URL (youtube-nocookie.com). */
export function getEmbedUrl(videoId) {
  return `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`;
}

export const getWatchUrl = (videoId) => `https://www.youtube.com/watch?v=${videoId}`;
export const getThumbUrl = (videoId) => `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
