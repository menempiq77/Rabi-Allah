import { socialLinks } from '../data/socialLinks'

export default function SocialLinks({ className = '', ids }) {
  const links = ids ? socialLinks.filter(({ id }) => ids.includes(id)) : socialLinks
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {links.map(({ id, label, handle, url }) => (
        <li key={id}>
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            aria-label={`Rabi Allah on ${label} ${handle}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-primary-300 hover:text-primary-700"
          >
            {label}
            <span className="font-normal text-slate-500">{handle}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
