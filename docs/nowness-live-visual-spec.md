# NOWNESS — live visual spec (captured 2026-12-17 from https://www.nowness.com)

Source of truth for the OVER IT × NOWNESS replica. Measurements are computed styles from headless Chrome at 1440×900 (desktop) and 390×844 (mobile).
Raw dumps: `docs/nowness-live-computed.json`, `docs/nowness-live-computed-detail.json`, `docs/nowness-film-text.txt`.
Reference screenshots: `screenshots/ref-nowness-hero.png`, `-mid.png`, `-footer.png`, `-full.png`, `-mobile.png`, `-film.png`, `-film-2.png`, `-menu.png`.

## Global
- Page background **#FFFFFF**, text **#000000**. Almost the entire site is WHITE with black type; the only dark surfaces are the film player stage (near-black #111 / #000 letterbox) and the black player action bar under the video. Hero image cards are full-colour photographs.
- Accent: muted gold/tan (~#C3A06E) used for active nav item, hover on titles, the circular Play button on the film player, and the menu close "×".
- Font: **futura-pt** (geometric sans) everywhere, fallback Helvetica, Arial. Use `"Jost", "Futura PT", Futura, "Century Gothic", Helvetica, Arial, sans-serif` as a stand-in (Jost is a free Futura clone — load from Google Fonts weights 400/450→500/600).
- Body 16px / 400. No serif anywhere.
- Content container: **1330px wide, 55px side gutters** at 1440 (≈3.8vw). Mobile gutter ~24px.

## Masthead (global-nav)
- Fixed/sticky, **white, height 104px** at 1440 (≈72px mobile), no border, no shadow.
- Left: hamburger icon (3 bars, ~22px) at x≈55, then the **NOWNESS wordmark** (thin geometric uppercase, ~241×44px, letter-spaced, weight light) at x≈115.
- Right cluster (container 451px, flex): text links **Series · Topics · Picks** (16px/400, black, ~45px gap), then icons: **search (magnifier outline)**, **play triangle (filled, = "queue/watch")**, **account (filled person)**, each ~24px, ~40px gap.
- Mobile: wordmark left, icons search/play/account + hamburger right.
- Hamburger opens a **left drawer (~320px wide, white)** over the page: uppercase 13px items SERIES / TOPICS / NOWNESS PICKS separated by 1px #000 rules, then categories (Art & Design, Culture & Lifestyles, Fashion & Beauty, Food & Travel, Music & Dance; 13px/500), then About us / Connect with NOWNESS / Contributors (13px/400), then "SITES .COM .ASIA .JP", then Instagram / TikTok / YouTube icons. Close icon becomes a gold ×.

## Home — section rhythm (scroll height ≈3600px desktop)
1. **Hero** (y=104): inset (not full-bleed) image inside the 1330px container, **1330×418 (~3.2:1)**, no radius. Text overlay left (x≈143, i.e. +88px inset), vertically centred: title `p.title-hero` **43px / 600 white**; deck 16px/400 white, max-width ~800px; **Watch** button: white bg, black text 16px/450, padding 14px 28px, radius 3px, play-triangle icon + 8px gap, 120×46.
   Mobile: image on top (full width, ~4:3), then text BELOW on white: title 26px/600 black, deck 18px, **black** Watch button with white text.
2. **LATEST FILMS** heading: `medium-title` **25px / 400 uppercase, letter-spacing 0.0225em, black**, ~40px margin above. Below: horizontal **carousel of 6 visible cards** (213px wide, thumbnails **213×118 ≈16:9**, ~17px gap), each: thumbnail with **duration badge** bottom-right (black bg, white 11px/450, padding 3px 6px, radius 3px), date 13px/400 ("14 December 2026"), title 16px/450. Small square chevron buttons (white, 1px #ddd) under the row left/right.
3. **Featured topic rows** (e.g. "THE ART OF DISCOMFORT", "BALLET ON FILM"): medium-title + **3-column grid** (cards 410px wide, ~36px gap), 16:9 images with duration badge, title **20px/450**, description 14px/400 line-height ~1.35, ~3 lines.
4. **FEATURED SERIES: IN MOTION**: medium-title + **2-column grid** of large 16:9 cards (~645px wide, ~36px gap).
5. **MORE TO LOVE**: 3-column cards (image + title + long 12–13px paragraph: exhibitions/events editorial).
6. **Newsletter** centred (482px): "SUBSCRIBE TO THE NOWNESS NEWSLETTER" medium-title, "Be the first to hear about our latest releases" 13px, email input 1px #000 border (285×28, radius 2px), two toggle switches (gold) with consent labels, **Subscribe** button: white, 1px solid #000, radius 3px, padding 14px 48px.
7. **Footer**: centred social icons (Instagram, TikTok, YouTube ~24px, 50px gap); links row About Us · Contact · Search · RSS (16px, gap 40px, centred); bottom row small 12px legal: left copyright, centre "© 2026 … All Rights Reserved.", right registration number.
- No dark sections on the homepage — rhythm is all white, separated by ~60–80px vertical spacing and section headings.

## Film detail (/films/:slug)
- Under masthead: **full-width dark player stage** (#111 sides, 16:9 video centred, ~683×384 at 1440 — letterboxed), **circular gold Play button (~70px, white triangle)** centred. Small square prev/next chevrons (outlined white) at left/right edges of the stage, vertically centred.
- **Black action bar** (~34px) right below the player: "+ Add to queue", "☰ Add to playlist", "ⓘ Credits", 5 outline hearts (rating) — white 12px, centred, ~45px gaps.
- Then a series/rail section ("NOWNESS PICKS") with 3-col cards and an outlined "Load more" button (1px #000, radius 3px, 12px).
- **Article** column centred, ~480px wide (x≈270–750 of 1024 view, i.e. ~690px at 1440): H1 **~38px/600** black, 2 lines; standfirst **16px/600**; body paragraphs 13–14px/400, line-height ~1.6; date "December 16, 2026"; category uppercase (CULTURE AND LIFESTYLES), series name, then tag list (Documentary, New York, Architecture…) and "See all related films: …".
- Then LATEST FILMS carousel and the same newsletter/footer.

## Series (/series)
- Black inset banner (1330×~250): "Series" 34px/600 white centred + 13px subtitle white. Then "LATEST EPISODES" medium-title + 2-col 16:9 grid with duration badges and titles.
