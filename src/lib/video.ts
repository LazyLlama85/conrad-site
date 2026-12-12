/** Turn a pasted YouTube/Vimeo link into a privacy-friendly embed with captions on. */
export interface VideoInfo {
  provider: 'youtube' | 'vimeo';
  id: string;
  embed: string; // iframe src (autoplay after the click on the poster)
  watch: string; // normal link, for no-JS and print
  thumb?: string;
}

export function parseVideo(raw: string, lang = 'en'): VideoInfo | null {
  if (!raw) return null;
  let u: URL;
  try {
    u = new URL(raw.trim());
  } catch {
    throw new Error(`videoUrl "${raw}" is not a valid URL (site.config.ts).`);
  }
  const host = u.hostname.replace(/^www\.|^m\./, '');
  let yt: string | null = null;
  if (host === 'youtu.be') yt = u.pathname.slice(1).split('/')[0];
  else if (host.endsWith('youtube.com') || host.endsWith('youtube-nocookie.com')) {
    yt = u.searchParams.get('v') ?? u.pathname.match(/\/(?:embed|shorts|live|v)\/([\w-]{6,})/)?.[1] ?? null;
  }
  if (yt) {
    const p = new URLSearchParams({ autoplay: '1', rel: '0', cc_load_policy: '1', cc_lang_pref: lang, hl: lang, modestbranding: '1' });
    return {
      provider: 'youtube',
      id: yt,
      embed: `https://www.youtube-nocookie.com/embed/${yt}?${p}`,
      watch: `https://www.youtube.com/watch?v=${yt}`,
      thumb: `https://i.ytimg.com/vi/${yt}/hqdefault.jpg`,
    };
  }
  if (host.endsWith('vimeo.com')) {
    const parts = u.pathname.split('/').filter(Boolean);
    const vi = parts.indexOf('video');
    const id = vi >= 0 ? parts[vi + 1] : parts.find((s) => /^\d+$/.test(s));
    if (!id) throw new Error(`Could not find a Vimeo video id in "${raw}".`);
    const hash = u.searchParams.get('h') ?? (vi < 0 ? parts[parts.indexOf(id) + 1] : undefined);
    const p = new URLSearchParams({ autoplay: '1', dnt: '1', texttrack: lang });
    if (hash) p.set('h', hash);
    return {
      provider: 'vimeo',
      id,
      embed: `https://player.vimeo.com/video/${id}?${p}`,
      watch: `https://vimeo.com/${id}${hash ? `/${hash}` : ''}`,
    };
  }
  throw new Error(`videoUrl must be a YouTube or Vimeo link, got "${raw}".`);
}
