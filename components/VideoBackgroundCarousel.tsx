'use client'

const videoSources = [
  '/videos/SHINDEFINITIVO.mp4',
  '/videos/santysamplevideo.mp4',
  '/videos/what-will-be-the-future-of-ai.mp4',
]

const videoCards = Array.from({ length: 10 }, (_, index) => ({
  id: index,
  src: videoSources[Math.floor(Math.random() * videoSources.length)],
}))

const rotationSpeed = '28s'

export function VideoBackgroundCarousel() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden select-none">
      <div className="absolute inset-0 z-10 bg-black/35" />
      <div className="scene-3d">
        <div className="card-3d" style={{ animationDuration: rotationSpeed }}>
          {videoCards.map((video) => (
            <div key={video.id} className="card-face" style={{ animationDuration: rotationSpeed }}>
            <video
              src={video.src}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              aria-hidden="true"
              className="h-full w-full rounded-[12px] object-cover"
            />
          </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        @keyframes autoRun3d {
          0% {
            transform: perspective(1400px) rotateY(0deg);
          }
          100% {
            transform: perspective(1400px) rotateY(-360deg);
          }
        }

        @keyframes animateBrightness {
          0% {
            filter: brightness(1);
          }
          45% {
            filter: brightness(0.12);
          }
          100% {
            filter: brightness(1);
          }
        }

        .scene-3d {
          position: relative;
          width: 440px;
          height: 240px;
          perspective: 1200px;
        }

        .card-3d {
          position: relative;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          animation-name: autoRun3d;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform;
        }

        .card-3d:hover {
          animation-play-state: paused !important;
        }

        .card-face {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 260px;
          height: 150px;
          overflow: hidden;
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.25);
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.45);
          transform-origin: center center;
          transform: translate(-50%, -50%);
          animation-name: animateBrightness;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform, filter;
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(8px);
        }

        .card-3d:hover .card-face {
          animation-play-state: paused !important;
        }

        .card-face:nth-child(1) {
          transform: translate(-50%, -50%) rotateY(0deg) translateZ(460px);
          animation-delay: -0s;
        }

        .card-face:nth-child(2) {
          transform: translate(-50%, -50%) rotateY(36deg) translateZ(460px);
          animation-delay: -0.7s;
        }

        .card-face:nth-child(3) {
          transform: translate(-50%, -50%) rotateY(72deg) translateZ(460px);
          animation-delay: -1.4s;
        }

        .card-face:nth-child(4) {
          transform: translate(-50%, -50%) rotateY(108deg) translateZ(460px);
          animation-delay: -2.1s;
        }

        .card-face:nth-child(5) {
          transform: translate(-50%, -50%) rotateY(144deg) translateZ(460px);
          animation-delay: -2.8s;
        }

        .card-face:nth-child(6) {
          transform: translate(-50%, -50%) rotateY(180deg) translateZ(460px);
          animation-delay: -3.5s;
        }

        .card-face:nth-child(7) {
          transform: translate(-50%, -50%) rotateY(216deg) translateZ(460px);
          animation-delay: -4.2s;
        }

        .card-face:nth-child(8) {
          transform: translate(-50%, -50%) rotateY(252deg) translateZ(460px);
          animation-delay: -4.9s;
        }

        .card-face:nth-child(9) {
          transform: translate(-50%, -50%) rotateY(288deg) translateZ(460px);
          animation-delay: -5.6s;
        }

        .card-face:nth-child(10) {
          transform: translate(-50%, -50%) rotateY(324deg) translateZ(460px);
          animation-delay: -6.3s;
        }
      `}</style>
    </div>
  )
}