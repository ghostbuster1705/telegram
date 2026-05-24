import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const timelineEvents = [
  { year: '1988', place: 'Донбасс', note: 'Рождение и первые культурные влияния.' },
  { year: '2000s', place: 'Краматорск', note: 'Формирование эстетики и провокационной подачи.' },
  { year: '2010s', place: 'Киев', note: 'Журналистика, редактура и выход в медиа-пространство.' },
  { year: 'Сейчас', place: 'Берлин', note: 'Перформанс, музыка и интернет-мифология.' },
];

const videos = [
  'https://www.youtube.com/embed/dQw4w9WgXcQ',
  'https://www.youtube.com/embed/3JZ_D3ELwOQ',
  'https://www.youtube.com/embed/kXYiU_JCYtU',
  'https://www.youtube.com/embed/9bZkp7q19f0',
];

const photoTiles = [
  'acid flash',
  'berlin basement',
  'raw mirror',
  'stage scream',
  'neon corridor',
  'archive tape',
  'cyber prayer',
  'night bus',
  'pixel riot',
];

const works = [
  { title: 'Хуебесы', year: '2019' },
  { title: 'Кружите меня!', year: '2021' },
  { title: 'Город из шума', year: '2023' },
  { title: 'Сигнал в бетон', year: '2024' },
];

const quotes = [
  'Я не скандал, я зеркало вашего скандала.',
  'Медиа любит кукол, но я пришла как ржавый нож.',
  'Если это слишком громко — значит вы наконец услышали.',
  'Икона не просит разрешения, икона горит.',
];

const socials = [
  { label: 'YouTube', url: 'https://www.youtube.com/', icon: 'YT' },
  { label: 'Instagram', url: 'https://www.instagram.com/', icon: 'IG' },
  { label: 'SoundCloud', url: 'https://soundcloud.com/', icon: 'SC' },
  { label: 'Facebook', url: 'https://www.facebook.com/', icon: 'FB' },
];

function App() {
  const [activeQuote, setActiveQuote] = useState(0);
  const [logoClicks, setLogoClicks] = useState(0);
  const [isEasterEggOn, setIsEasterEggOn] = useState(false);

  useEffect(() => {
    const ticker = setInterval(() => {
      setActiveQuote((prev) => (prev + 1) % quotes.length);
    }, 4200);
    return () => clearInterval(ticker);
  }, []);

  const triggerEasterEgg = () => {
    setIsEasterEggOn(true);

    try {
      const audioContext = new window.AudioContext();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      oscillator.type = 'sawtooth';
      oscillator.frequency.setValueAtTime(120, audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(720, audioContext.currentTime + 0.35);
      gainNode.gain.setValueAtTime(0.12, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.45);
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      oscillator.start();
      oscillator.stop(audioContext.currentTime + 0.45);
    } catch (_error) {
      // Audio can be blocked by browser policies; visual effect still works.
    }

    setTimeout(() => setIsEasterEggOn(false), 2400);
  };

  const handleLogoClick = () => {
    const nextCount = logoClicks + 1;
    if (nextCount >= 5) {
      setLogoClicks(0);
      triggerEasterEgg();
      return;
    }
    setLogoClicks(nextCount);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0a0a0a] text-zinc-100">
      <div className="neon-bg pointer-events-none fixed inset-0 z-0" />

      <header className="sticky top-0 z-30 border-b border-fuchsia-500/20 bg-black/55 backdrop-blur-lg">
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <button className="logo-mark" onClick={handleLogoClick} type="button">
            С
          </button>
          <ul className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.2em] text-zinc-300 sm:gap-6">
            <li>
              <a href="#about">Био</a>
            </li>
            <li>
              <a href="#media">Медиа</a>
            </li>
            <li>
              <a href="#works">Работы</a>
            </li>
            <li>
              <a href="#quotes">Лор</a>
            </li>
            <li>
              <a href="#links">Ссылки</a>
            </li>
          </ul>
        </nav>
      </header>

      <main className="relative z-10">
        <section className="mx-auto flex min-h-[80vh] w-full max-w-6xl flex-col justify-center px-4 py-20 sm:px-6">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4 font-['Unbounded'] text-sm uppercase tracking-[0.22em] text-[#f5e642]"
          >
            cult signal online
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            data-text="СЕРОНХЕЛИЯ"
            className="glitch-title text-5xl font-black sm:text-7xl md:text-8xl"
          >
            СЕРОНХЕЛИЯ
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.8 }}
            className="mt-6 max-w-2xl text-lg text-zinc-300 sm:text-2xl"
          >
            медиашлюха / арт-критик / интернет-икона
          </motion.p>
        </section>

        <section id="about" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="section-title">About / Bio</h2>
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
            <motion.article
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              className="neon-card"
            >
              <p className="text-lg leading-relaxed text-zinc-200">
                Серонхелия (Сергей Дудник) — интернет-персона и провокатор с резкой медиа-подачей,
                где журналистика, перформанс и музыкальная агрессия смешиваются в один жанр.
                Редактор медиа «Один з нас», автор шумных высказываний и сценических образов.
              </p>
              <p className="mt-4 text-sm uppercase tracking-[0.18em] text-[#f5e642]">
                journalist / editor / performer
              </p>
            </motion.article>

            <motion.ul
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              className="space-y-4"
            >
              {timelineEvents.map((event) => (
                <li key={event.year + event.place} className="timeline-item">
                  <span className="timeline-year">{event.year}</span>
                  <h3 className="timeline-place">{event.place}</h3>
                  <p className="mt-1 text-sm text-zinc-300">{event.note}</p>
                </li>
              ))}
            </motion.ul>
          </div>
        </section>

        <section id="media" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="section-title">Media / Gallery</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {videos.map((src) => (
              <motion.div
                key={src}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                className="video-frame"
              >
                <iframe
                  src={src}
                  title="Seronheliya media placeholder"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </motion.div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-fuchsia-400/25 bg-black/45 p-5">
            <h3 className="font-['Unbounded'] text-xl text-[#ff2d78]">Music portals</h3>
            <div className="mt-3 flex flex-wrap gap-4 text-sm uppercase tracking-[0.18em]">
              <a href="https://soundcloud.com/" target="_blank" rel="noreferrer">
                SoundCloud
              </a>
              <a href="https://www.last.fm/" target="_blank" rel="noreferrer">
                Last.fm
              </a>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {photoTiles.map((tile, idx) => (
              <motion.div
                key={tile}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.03 }}
                viewport={{ once: true, amount: 0.2 }}
                className="photo-tile"
              >
                <span>{tile}</span>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="works" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="section-title">Discography / Works</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {works.map((work, idx) => (
              <motion.article
                key={work.title}
                initial={{ opacity: 0, rotateZ: -1.2, y: 20 }}
                whileInView={{ opacity: 1, rotateZ: 0, y: 0 }}
                transition={{ delay: idx * 0.07 }}
                viewport={{ once: true, amount: 0.25 }}
                className="work-card"
              >
                <div className="cover-placeholder" />
                <h3 className="mt-4 text-2xl font-['Russo_One']">{work.title}</h3>
                <p className="mt-2 text-sm uppercase tracking-[0.2em] text-zinc-300">{work.year}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="quotes" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="section-title">Quotes / Lore</h2>
          <div className="quote-stage mt-8">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={quotes[activeQuote]}
                initial={{ opacity: 0, y: 20, filter: 'blur(5px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -16, filter: 'blur(4px)' }}
                transition={{ duration: 0.45 }}
                className="quote-tag"
              >
                {quotes[activeQuote]}
              </motion.blockquote>
            </AnimatePresence>
          </div>
        </section>

        <section id="links" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="section-title">Links / Socials</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {socials.map((social) => (
              <a key={social.label} className="social-card" href={social.url} target="_blank" rel="noreferrer">
                <span className="social-icon">{social.icon}</span>
                <span className="text-sm uppercase tracking-[0.2em]">{social.label}</span>
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-fuchsia-500/20 px-4 py-8 text-center text-sm text-zinc-300">
        © Серонхелия — всех ебала
      </footer>

      <AnimatePresence>
        {isEasterEggOn && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center bg-black/70"
          >
            <motion.div
              initial={{ scale: 0.4, rotate: -18 }}
              animate={{ scale: [0.5, 1.06, 1], rotate: [0, 9, -8, 3, 0] }}
              transition={{ duration: 1.6, times: [0, 0.38, 1] }}
              className="surprise-card"
            >
              SIGNAL OVERLOAD
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
