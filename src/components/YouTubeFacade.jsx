import { useState } from 'react'
import { Play } from 'lucide-react'

export default function YouTubeFacade({ video, title, playLabel, poster }) {
  const [playing, setPlaying] = useState(false)
  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl bg-primary-950">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video}?autoplay=1`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
          ref={(element) => element?.focus()}
        />
      ) : (
        <button
          type="button"
          aria-label={playLabel}
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 grid h-full w-full place-items-center focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-gold-300"
        >
          <img
            src={poster || `https://i.ytimg.com/vi/${video}/hqdefault.jpg`}
            width="480"
            height="360"
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <span className="relative grid h-16 w-16 place-items-center rounded-full bg-primary-950/90 text-white transition group-hover:bg-primary-700">
            <Play className="h-7 w-7" fill="currentColor" aria-hidden="true" />
          </span>
        </button>
      )}
    </div>
  )
}
