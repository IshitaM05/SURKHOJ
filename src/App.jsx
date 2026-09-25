import { useRef, useState } from 'react'
import './surkhoj.css'
import songs from './data/songs'

const categories = [
  { label: 'Folk', script: 'मिट्टी की खुशबू', note: 'rooted & raw' },
  { label: 'Filmi', script: 'सीन शुरू', note: 'main character energy' },
  { label: 'Chatpate', script: 'थोड़ा मसाला', note: 'full volume only' },
  { label: 'Sufi', script: 'दिल से', note: 'for the long way home' },
  { label: 'Retro', script: 'पुरानी यादें', note: 'new listening' },
]

const tracks = songs

function TopNav({ menuOpen, setMenuOpen }) {
  return <nav className="topbar relative z-[5] flex h-[92px] items-center justify-between border-b-2 !border-[var(--cream)]" aria-label="Main navigation"><a className="wordmark text-[28px] font-black tracking-[-.13em]" href="#top" aria-label="SurKhoj home">sur<span className="text-[var(--sindoor)]">k</span>hoj</a><div className="nav-links flex gap-[34px] text-[11px] uppercase text-[var(--cream)]"><a href="#kya-sunein">kya sunna hai?</a><a href="#archive">archive</a></div><button className={`menu-trigger relative z-[2] grid h-[43px] w-[43px] place-content-center gap-[6px] rounded-full border-2 !border-[var(--ink)] bg-[var(--haldi)] ${menuOpen ? 'is-open' : ''}`} type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation menu"><span></span><span></span></button>{menuOpen && <div className="menu-panel absolute right-0 top-[76px] z-10 w-[min(280px,80vw)] border-2 !border-[var(--ink)] bg-[var(--maroon)] p-[25px] text-[var(--cream)]"><p>press play.<br /><em>phir milte hain.</em></p><a href="#kya-sunein" onClick={() => setMenuOpen(false)}>open the jukebox ↗</a></div>}</nav>
}

function FilmPoster() {
  return <div className="film-poster relative overflow-hidden border-2 !border-[var(--ink)]" role="img" aria-label="Abstract vintage Indian music poster"><div className="poster-sun"></div><div className="poster-wave poster-wave-one"></div><div className="poster-wave poster-wave-two"></div><div className="poster-copy"><span>एक</span><b>अजनबी<br />आवाज़</b><small>AN IMAGINARY SOUND ARCHIVE</small></div><div className="poster-credit">SURKHOJ presents<br />a song you almost remember</div><div className="poster-stamp">VOL. 01<br />STEREO</div></div>
}

function CategoryTile({ category, active, onSelect }) {
  return <button className={`category-tile relative min-h-[120px] border-2 !border-[var(--ink)] p-[15px] text-left transition-transform ${active ? 'active' : ''}`} type="button" onClick={onSelect}><span className="tile-label block text-[10px] uppercase">{category.label}</span><strong className="mt-[13px] block text-[24px] font-normal leading-[.9]">{category.script}</strong><small className="mt-2 block text-[10px]">{category.note}</small><b className="absolute bottom-[10px] right-[13px] text-[18px] font-normal">↗</b></button>
}

function MusicArtifact({ track, playing, onPlay }) {
  return <article className={`music-artifact relative grid min-h-[151px] grid-cols-[29px_132px_1fr_auto_38px] items-center gap-[18px] border-t-2 !border-[var(--cream)] px-2 py-3 max-md:grid-cols-[19px_77px_1fr_37px] max-md:gap-3 ${track.tone} ${playing ? 'playing' : ''}`}><div className="artifact-number self-start pt-2 text-[10px]">{track.number}</div><div className="cassette-art relative grid h-[121px] place-items-center overflow-hidden border-2 !border-[var(--ink)] max-md:h-[87px]"><span className="cassette-label">{track.label}</span><div className="reel reel-left"></div><div className="reel reel-right"></div><b>{track.artist.slice(0, 1)}</b></div><div className="artifact-copy min-w-0"><p className="track-type">{track.type}</p><h3 className="my-[7px] text-[clamp(22px,2.2vw,32px)] leading-[.9] tracking-[-.08em] max-md:text-[20px]">{track.title}</h3><p className="script-title">{track.transliteration}</p><p className="track-artist">{track.artist} <span>/</span> {track.movie}</p></div><span className="track-duration text-[10px] max-md:hidden">{track.duration}</span><button className="track-play h-[38px] w-[38px] rounded-full border-2 !border-[var(--cream)] bg-transparent text-[15px]" type="button" onClick={onPlay} aria-label={`${playing ? 'Pause' : 'Play'} ${track.title}`}>{playing ? 'Ⅱ' : '▶'}</button>{playing && <div className="equalizer" aria-hidden="true"><i></i><i></i><i></i><i></i></div>}</article>
}

function App() {
  const [activeCategory, setActiveCategory] = useState('Filmi')
  const [playingTrack, setPlayingTrack] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [audioError, setAudioError] = useState('')
  const audioRef = useRef(null)

  function playTrack(track) {
    const audio = audioRef.current
    if (!audio) return
    setAudioError('')
    if (playingTrack === track.id) {
      audio.pause()
      setPlayingTrack(null)
      return
    }
    audio.pause()
    audio.src = track.audioSrc
    audio.currentTime = 0
    setPlayingTrack(track.id)
    audio.play().catch(() => {
      setPlayingTrack(null)
      setAudioError(`Could not play ${track.title}. Check that its local MP3 is available and supported by this browser.`)
    })
  }

  return <main className="site-shell relative mx-auto max-w-[1480px] overflow-hidden bg-[var(--ink)] px-[clamp(22px,5.2vw,80px)] text-[var(--cream)]" onPointerMove={(event) => document.documentElement.style.setProperty('--pointer-x', `${event.clientX}px`)}><div className="cursor-glow" aria-hidden="true"></div><TopNav menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
    <section className="hero relative min-h-[760px] py-[67px] pb-[108px] max-md:min-h-[810px] max-md:pt-10" id="top"><div className="hero-index flex gap-[14px] text-[10px] uppercase"><span>/ 001</span><span>surkhoj music archive • भारत</span></div><div className="hero-copy relative z-[2] w-[63%] pt-[55px] max-lg:w-[72%] max-md:w-full max-md:pt-[46px]"><p className="kicker">AI-powered discovery<br />for the musically curious</p><h1>Discover the<br /><span>music</span> you<br />didn't know<br />you needed.</h1><p className="hero-description">Thoda purana, thoda anjaana. A living map of songs, sounds and stories from across India.</p><a className="text-link inline-block border-b-2 !border-[var(--sindoor)] pb-[7px] text-[11px] uppercase" href="#kya-sunein">Kya sunna hai? <b>↘</b></a></div><FilmPoster /><div className="hero-side-note"><span>turn the tape</span><b>↓</b></div><div className="hero-phrase">आवाज़ें जो<br /><em>रास्ता बदल दें</em></div></section>
    <section className="category-section relative grid min-h-[615px] grid-cols-[78px_.8fr_1.2fr] gap-[clamp(32px,6vw,95px)] border-y-2 !border-[var(--cream)] py-[111px] pb-[125px] max-lg:grid-cols-[45px_1fr] max-md:grid-cols-[31px_1fr] max-md:gap-[23px] max-md:py-[76px] max-md:pb-[86px]" id="kya-sunein"><div className="section-marker text-[var(--sindoor)]"><span>02</span><p>choose your raag</p></div><div className="category-intro"><p className="kicker">Aaj ka sawaal</p><h2>आज क्या<br /><em>सुनें?</em></h2><p className="intro-copy">Pick a feeling, a memory, a little bit of masala. We will find the rest.</p></div><div className="category-grid grid grid-cols-2 content-start gap-[9px] max-lg:col-start-2 max-md:gap-[7px]">{categories.map((category) => <CategoryTile key={category.label} category={category} active={activeCategory === category.label} onSelect={() => setActiveCategory(category.label)} />)}<p className="active-signal col-span-full">currently browsing <strong>{activeCategory}</strong> <span>• अपना वाला sound</span></p></div></section>
    <section className="archive-section grid grid-cols-[.72fr_1.28fr] gap-[clamp(42px,8vw,125px)] bg-[var(--ink)] py-[130px] pb-[145px] max-lg:grid-cols-1 max-lg:gap-8 max-md:py-[88px] max-md:pb-[102px]" id="archive"><div className="archive-header"><div className="section-marker"><span>03</span><p>freshly found</p></div><p className="kicker">Surkhoj radio / transmission 001</p><h2>Gaane jo<br /><em>yaad aate hain.</em></h2><p className="archive-note">Six local songs surfaced from the supplied collection.</p>{audioError && <p className="error-copy" role="alert">{audioError}</p>}</div><div className="tracks pt-[35px] max-lg:pt-0">{tracks.map((track) => <MusicArtifact key={track.id} track={track} playing={playingTrack === track.id} onPlay={() => playTrack(track)} />)}</div><audio ref={audioRef} preload="none" onEnded={() => setPlayingTrack(null)} onError={() => { setPlayingTrack(null); setAudioError('The selected local audio could not be decoded by this browser.') }} /></section>
    <div className="marquee" aria-hidden="true"><span>DESI DETOURS ✳ MITTI SE MUSIC TAK ✳ PLAY SOMETHING UNEXPECTED ✳</span></div><footer className="site-footer grid grid-cols-3 items-end gap-[30px] bg-[var(--maroon)] py-7 pb-[45px] max-md:grid-cols-2 max-md:gap-[15px]"><a className="wordmark text-[28px] font-black tracking-[-.13em]" href="#top">sur<span>k</span>hoj</a><p>For people who listen<br />between the lines.</p><div className="flex justify-between gap-5 text-[10px] uppercase"><span>est. 2026 / everywhere</span><a href="#top">back to top ↑</a></div></footer>
  </main>
}

export default App