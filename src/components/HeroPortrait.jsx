import { motion } from 'framer-motion';

export default function HeroPortrait() {
  const portraitSrc = `${import.meta.env.BASE_URL}arya-portrait.png`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto flex w-full max-w-[360px] items-center justify-center sm:max-w-[400px] lg:max-w-[430px]"
    >
      {/* Localized burgundy/wine-red ambient glow that fades smoothly into #080B14 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-10 rounded-full opacity-80 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(159, 64, 86, 0.42) 0%, rgba(84, 24, 39, 0.35) 38%, rgba(59, 16, 28, 0.18) 60%, rgba(8, 11, 20, 0) 78%)',
        }}
      />

      {/* Portrait frame with localized burgundy-to-dark-red gradient */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="group relative w-full overflow-hidden rounded-[2rem] border border-[#C76B79]/30 p-[2px] shadow-[0_24px_70px_-16px_rgba(84,24,39,0.75)]"
        style={{
          background:
            'linear-gradient(155deg, rgba(232,185,181,0.4) 0%, rgba(159,64,86,0.35) 38%, rgba(59,16,28,0.45) 75%, rgba(8,11,20,0.85) 100%)',
        }}
      >
        <div
          className="relative overflow-hidden rounded-[calc(2rem-2px)] pt-6"
          style={{
            background:
              'radial-gradient(circle at 50% 34%, #9F4056 0%, #541827 42%, #3B101C 76%, #1B0910 100%)',
          }}
        >
          {/* Soft warm rose halo behind the shoulders & head */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[22%] h-56 w-56 -translate-x-1/2 rounded-full opacity-55 blur-2xl"
            style={{
              background:
                'radial-gradient(circle, rgba(232, 185, 181, 0.5) 0%, rgba(199, 107, 121, 0.25) 50%, rgba(59, 16, 28, 0) 75%)',
            }}
          />

          {/* Exact user-provided portrait photo */}
          <div className="relative flex aspect-[4/5] w-full items-end justify-center overflow-hidden">
            <img
              src={portraitSrc}
              alt="Arya Bhaktwarti"
              className="relative z-10 h-full w-full scale-[1.08] object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.11]"
              style={{
                filter: 'drop-shadow(0 18px 28px rgba(18, 4, 8, 0.65))',
              }}
            />
          </div>

          {/* Subtle bottom vignette blending into dark navy edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20"
            style={{
              background:
                'linear-gradient(to top, rgba(8, 11, 20, 0.58) 0%, rgba(59, 16, 28, 0) 100%)',
            }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
