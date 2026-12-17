import { Link } from 'react-router-dom'
import type { Campaign } from '../config/brand'

export default function CampaignHero({ campaign, priority, height = 'h-[100svh] min-h-[560px]' }: { campaign: Campaign; priority?: boolean; height?: string }) {
  return (
    <section className={`relative w-full ${height} overflow-hidden bg-neutral-900 text-white`} aria-label={campaign.title}>
      <picture>
        <source media="(max-width: 767px)" srcSet={campaign.mobileImage} />
        <img
          src={campaign.image}
          alt={campaign.title}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </picture>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 pb-12 md:pb-16">
          <p className="micro !text-[10px] md:!text-[11px] opacity-90">{campaign.eyebrow}</p>
          <h2 className="mt-3 text-[30px] leading-[1.05] md:text-[56px] font-semibold tracking-[-0.01em] max-w-[820px]">{campaign.title}</h2>
          <p className="mt-4 max-w-[520px] text-[13px] md:text-[15px] leading-relaxed text-white/85">{campaign.description}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            {campaign.ctas.map((c, i) => (
              <Link key={c.label} to={c.to} className={i === 0 ? 'btn-white' : 'btn-ghost-white'}>
                {c.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
