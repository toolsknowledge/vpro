import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { getEmbedUrl, getWatchUrl } from '../../utils/youtube';

export default function VideoPlayer({ videoId, title }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (!videoId) {
    return <div className="flex aspect-video items-center justify-center rounded-2xl bg-ink-900 text-sm text-ink-300">Video is not available for this session.</div>;
  }
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-ink-900 shadow-lift">
      {!loaded && !failed && (
        <div className="absolute inset-0 flex items-center justify-center" role="status">
          <span className="h-9 w-9 animate-spin rounded-full border-2 border-white/20 border-t-brand-500" />
        </div>
      )}
      <iframe
        key={videoId}
        src={getEmbedUrl(videoId)}
        title={title}
        className="absolute inset-0 h-full w-full"
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
      />
      {failed && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-ink-900 p-6 text-center text-white">
          <p className="text-sm">The video couldn't be loaded here.</p>
          <a href={getWatchUrl(videoId)} target="_blank" rel="noopener noreferrer" className="btn-primary btn-sm"><ExternalLink size={14} /> Watch on YouTube</a>
        </div>
      )}
    </div>
  );
}
