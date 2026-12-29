export default function BackgroundBlobs() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div
        className="blob-one absolute -top-24 -left-24 h-[28rem] w-[28rem] rounded-full opacity-70 blur-[90px] md:h-[36rem] md:w-[36rem] md:blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(248,187,208,0.95) 0%, rgba(255,240,245,0) 70%)',
        }}
      />
      <div
        className="blob-two absolute top-[22%] -right-28 h-[26rem] w-[26rem] rounded-full opacity-75 blur-[90px] md:h-[38rem] md:w-[38rem] md:blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(229,212,245,0.98) 0%, rgba(255,240,245,0) 72%)',
        }}
      />
      <div
        className="blob-three absolute bottom-[6%] left-[18%] h-[24rem] w-[24rem] rounded-full opacity-60 blur-[90px] md:h-[34rem] md:w-[34rem] md:blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(248,187,208,0.85) 0%, rgba(229,212,245,0.45) 45%, rgba(255,240,245,0) 72%)',
        }}
      />
      <div
        className="blob-one absolute top-[62%] right-[10%] h-[18rem] w-[18rem] rounded-full opacity-45 blur-[80px] md:h-[26rem] md:w-[26rem]"
        style={{
          background:
            'radial-gradient(circle, rgba(214,51,108,0.22) 0%, rgba(255,240,245,0) 72%)',
          animationDelay: '-8s',
        }}
      />
    </div>
  );
}
