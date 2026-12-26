import { ExternalLink, Link2 } from 'lucide-react';
import { FRIEND_LINKS } from '../content/links';

export function LinksPage() {
  return (
    <div className="mx-auto max-w-[960px]">
      <section className="rounded-card border border-line bg-surface p-5 shadow-card sm:p-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-3 py-1 text-xs font-medium text-primary">
          <Link2 size={13} />
          友情链接
        </span>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">友情链接</h1>
        <p className="mt-2 max-w-[600px] text-[15px] leading-relaxed text-ink-secondary">
          几个同样认真做内容的小站，复习累了可以换个脑子逛逛。
        </p>
      </section>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {FRIEND_LINKS.map((link) => (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col rounded-card border border-line bg-surface p-5 shadow-card transition-colors hover:border-primary"
          >
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-[15px] font-semibold leading-6 text-ink transition-colors group-hover:text-primary">
                {link.name}
              </h2>
              <ExternalLink size={15} className="mt-1 shrink-0 text-ink-secondary transition-colors group-hover:text-primary" />
            </div>
            <span className="mt-2 inline-flex w-fit rounded-full bg-primary-soft px-2.5 py-1 text-[11px] font-medium text-primary">
              {link.tag}
            </span>
            <p className="mt-3 flex-1 text-sm leading-6 text-ink-secondary">{link.desc}</p>
            <span className="mt-4 truncate border-t border-line pt-3 text-xs text-ink-secondary">
              {link.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
