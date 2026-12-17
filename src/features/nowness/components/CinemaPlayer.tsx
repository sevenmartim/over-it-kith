import { useCallback, useEffect, useRef, useState, type PointerEvent as RPointerEvent } from 'react'
import { Link } from 'react-router-dom'
import { img } from '../assets'
import { NW } from '../context'
import { durationToSeconds, focusOf, formatTime, type Film } from '../data'
import { EyeMark } from './EyeMark'
import {
  IconChevronLeft,
  IconChevronRight,
  IconExitFullscreen,
  IconFullscreen,
  IconMute,
  IconPause,
  IconPlay,
  IconReplay,
  IconVolume,
} from './Icons'

interface Props {
  film: Film
  prev?: Film
  next?: Film
  list?: string
}

const isTyping = (t: EventTarget | null) => {
  const el = t as HTMLElement | null
  return !!el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))
}

/**
 * Cinema player. Films with a `videoSrc` play the real file (duration from its metadata); the rest
 * are simulated — the still plays as an ambient Ken-Burns "video" while a requestAnimationFrame
 * clock advances the timeline. Mount with `key={film.slug}` to reset.
 */
export default function CinemaPlayer({ film, prev, next, list }: Props) {
  const real = !!film.videoSrc
  const video = useRef<HTMLVideoElement>(null)
  const [metaDuration, setMetaDuration] = useState<number | null>(null)
  const total = metaDuration ?? durationToSeconds(film.duration)
  const stage = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  const timeRef = useRef(0)
  const dragging = useRef(false)
  const hideTimer = useRef<number | undefined>(undefined)

  const [started, setStarted] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [ended, setEnded] = useState(false)
  const [time, setTime] = useState(0)
  const [muted, setMuted] = useState(false)
  const [fullscreen, setFullscreen] = useState(false)
  const [idle, setIdle] = useState(false)
  const [hover, setHover] = useState<number | null>(null)

  /* ---- real video: mirror play state, mute and position ---- */
  useEffect(() => {
    const v = video.current
    if (!real || !v) return
    if (playing) void v.play().catch(() => setPlaying(false))
    else v.pause()
  }, [playing, real])

  useEffect(() => {
    if (video.current) video.current.muted = muted
  }, [muted])

  useEffect(() => {
    if (!real || !playing) return
    let raf = 0
    const tick = () => {
      const v = video.current
      if (v && !dragging.current) {
        timeRef.current = v.currentTime
        setTime(v.currentTime)
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing, real])

  /* ---- simulated clock ---- */
  useEffect(() => {
    if (!playing || real) return
    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(0.25, (now - last) / 1000)
      last = now
      if (!dragging.current) {
        timeRef.current = Math.min(total, timeRef.current + dt)
        setTime(timeRef.current)
        if (timeRef.current >= total) {
          setPlaying(false)
          setEnded(true)
          return
        }
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing, total, real])

  const seek = useCallback(
    (sec: number) => {
      timeRef.current = Math.max(0, Math.min(total, sec))
      setTime(timeRef.current)
      if (real && video.current) video.current.currentTime = timeRef.current
      if (timeRef.current < total) setEnded(false)
    },
    [total, real],
  )

  const play = useCallback(() => {
    if (timeRef.current >= total) seek(0)
    setStarted(true)
    setEnded(false)
    setPlaying(true)
  }, [seek, total])

  const toggle = useCallback(() => (playing ? setPlaying(false) : play()), [playing, play])

  const toggleFullscreen = useCallback(() => {
    const el = stage.current
    if (!el) return
    if (document.fullscreenElement) void document.exitFullscreen?.()
    else void el.requestFullscreen?.().catch(() => {})
  }, [])

  useEffect(() => {
    const onFs = () => setFullscreen(document.fullscreenElement === stage.current)
    document.addEventListener('fullscreenchange', onFs)
    return () => document.removeEventListener('fullscreenchange', onFs)
  }, [])

  /* ---- keyboard ---- */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || isTyping(e.target)) return
      if (document.querySelector('.nw-search')) return
      const onControl = (e.target as HTMLElement | null)?.closest?.('button, a')
      switch (e.key) {
        case ' ':
        case 'k':
          if (e.key === ' ' && onControl) return // let the focused control handle it
          e.preventDefault()
          toggle()
          break
        case 'ArrowRight':
          e.preventDefault()
          setStarted(true)
          seek(timeRef.current + 5)
          break
        case 'ArrowLeft':
          e.preventDefault()
          setStarted(true)
          seek(timeRef.current - 5)
          break
        case 'm':
          setMuted((m) => !m)
          break
        case 'f':
          toggleFullscreen()
          break
        default:
          return
      }
      poke()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [toggle, seek, toggleFullscreen])

  /* ---- auto-hide controls while playing ---- */
  const poke = useCallback(() => {
    setIdle(false)
    window.clearTimeout(hideTimer.current)
    hideTimer.current = window.setTimeout(() => setIdle(true), 2600)
  }, [])
  useEffect(() => () => window.clearTimeout(hideTimer.current), [])

  /* ---- scrubbing ---- */
  const fractionAt = (clientX: number) => {
    const r = bar.current?.getBoundingClientRect()
    if (!r || !r.width) return 0
    return Math.max(0, Math.min(1, (clientX - r.left) / r.width))
  }
  const onBarDown = (e: RPointerEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    dragging.current = true
    setStarted(true)
    seek(fractionAt(e.clientX) * total)
  }
  const onBarMove = (e: RPointerEvent<HTMLDivElement>) => {
    const f = fractionAt(e.clientX)
    setHover(f)
    if (dragging.current) seek(f * total)
  }
  const onBarUp = (e: RPointerEvent<HTMLDivElement>) => {
    dragging.current = false
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId)
  }

  const pct = total ? (time / total) * 100 : 0
  const showControls = started && (!playing || !idle)

  return (
    <div
      ref={stage}
      className={`nw-stage${real ? ' is-real' : ''}${playing ? ' is-playing' : ''}${started ? ' is-started' : ''}${fullscreen ? ' is-fullscreen' : ''}${showControls ? '' : ' is-idle'}`}
      onPointerMove={poke}
    >
      {prev ? (
        <Link to={NW.film(prev.slug, list)} className="nw-stage__nav nw-stage__nav--prev" aria-label={`Previous film: ${prev.title}`} title={prev.title}>
          <IconChevronLeft size={18} />
        </Link>
      ) : null}

      <div className="nw-screen">
        <div className="nw-screen__media" onClick={toggle} aria-hidden="true">
          {real ? (
            <video
              ref={video}
              src={film.videoSrc}
              className="nw-screen__video"
              preload="metadata"
              playsInline
              disablePictureInPicture
              onLoadedMetadata={(e) => {
                const d = e.currentTarget.duration
                if (Number.isFinite(d) && d > 0) setMetaDuration(d)
              }}
              onEnded={() => {
                setPlaying(false)
                setEnded(true)
              }}
            />
          ) : null}
          {!real || !started ? (
            <img
              src={img(film.image)}
              alt=""
              className={`nw-screen__img${real ? ' nw-screen__img--still' : ''}`}
              draggable={false}
              style={{ objectPosition: focusOf(film.image, film.focus) }}
            />
          ) : null}
          <div className="nw-screen__grain" />
        </div>
        <EyeMark tone="white" className="nw-screen__mark" />

        {!started ? (
          <div className="nw-screen__titlecard" aria-hidden="true">
            <span>{film.title}</span>
          </div>
        ) : null}

        {!playing && !ended ? (
          <button type="button" className="nw-bigplay" onClick={play} aria-label={started ? 'Resume video' : 'Play video'}>
            <IconPlay size={30} />
          </button>
        ) : null}

        {ended ? (
          <div className="nw-endcard" role="status">
            <p className="nw-endcard__kicker">{next ? 'Up next' : 'Thanks for watching'}</p>
            {next ? <p className="nw-endcard__title">{next.title}</p> : null}
            <div className="nw-endcard__actions">
              <button type="button" className="nw-endcard__btn" onClick={play}>
                <IconReplay size={16} /> Replay
              </button>
              {next ? (
                <Link to={NW.film(next.slug, list)} className="nw-endcard__btn nw-endcard__btn--gold">
                  <IconPlay size={14} /> Play next
                </Link>
              ) : null}
            </div>
          </div>
        ) : null}

        {started ? (
          <div className={`nw-controls${showControls ? '' : ' is-hidden'}`}>
            <button type="button" className="nw-controls__btn" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'}>
              {playing ? <IconPause size={16} /> : <IconPlay size={16} />}
            </button>
            <span className="nw-controls__time" aria-live="off">
              {formatTime(time)} <span className="nw-controls__sep">/</span> {formatTime(total)}
            </span>
            <div
              ref={bar}
              className="nw-timeline"
              role="slider"
              tabIndex={0}
              aria-label="Seek"
              aria-valuemin={0}
              aria-valuemax={total}
              aria-valuenow={Math.round(time)}
              aria-valuetext={`${formatTime(time)} of ${formatTime(total)}`}
              onPointerDown={onBarDown}
              onPointerMove={onBarMove}
              onPointerUp={onBarUp}
              onPointerCancel={onBarUp}
              onPointerLeave={() => setHover(null)}
            >
              <div className="nw-timeline__rail">
                {hover !== null ? <div className="nw-timeline__hover" style={{ width: `${hover * 100}%` }} /> : null}
                <div className="nw-timeline__fill" style={{ width: `${pct}%` }} />
                <div className="nw-timeline__knob" style={{ left: `${pct}%` }} />
              </div>
              {hover !== null ? (
                <span className="nw-timeline__tip" style={{ left: `${hover * 100}%` }}>
                  {formatTime(hover * total)}
                </span>
              ) : null}
            </div>
            <span className={`nw-eq${playing && !muted ? ' is-on' : ''}`} aria-hidden="true">
              <i /><i /><i />
            </span>
            <button type="button" className="nw-controls__btn" onClick={() => setMuted((m) => !m)} aria-label={muted ? 'Unmute' : 'Mute'} aria-pressed={muted}>
              {muted ? <IconMute size={18} /> : <IconVolume size={18} />}
            </button>
            <button type="button" className="nw-controls__btn" onClick={toggleFullscreen} aria-label={fullscreen ? 'Exit full screen' : 'Full screen'}>
              {fullscreen ? <IconExitFullscreen size={16} /> : <IconFullscreen size={16} />}
            </button>
          </div>
        ) : null}
      </div>

      {next ? (
        <Link to={NW.film(next.slug, list)} className="nw-stage__nav nw-stage__nav--next" aria-label={`Next film: ${next.title}`} title={next.title}>
          <IconChevronRight size={18} />
        </Link>
      ) : null}
    </div>
  )
}
