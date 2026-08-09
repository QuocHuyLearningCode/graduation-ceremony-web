"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";

import "./Hero.css";
import CapyCursor from "../../components/CapyCursor";

const GRADUATION = new Date("2026-08-15T08:00:00+07:00").getTime();

const START = new Date("2026-08-08T00:00:00+07:00").getTime();

function getRemaining(now = Date.now()) {
  const distance = Math.max(0, GRADUATION - now);

  return {
    distance,
    days: Math.floor(distance / 86_400_000),
    hours: Math.floor((distance / 3_600_000) % 24),
    minutes: Math.floor((distance / 60_000) % 60),
    seconds: Math.floor((distance / 1_000) % 60),
  };
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export default function Hero() {
  const [remaining, setRemaining] = useState(() => getRemaining());

  const [progressMode, setProgressMode] = useState(false);

  const [showSpeech, setShowSpeech] = useState(false);

  const [musicOn, setMusicOn] = useState(false);

  const [dateDrop, setDateDrop] = useState({
    x: 0,
    ropeHeight: 54,
    dragging: false,
    hasBeenDragged: false,
  });

  /*
   * displayedProgress bắt đầu từ 0 để khi mở
   * chế độ hành trình, thanh load chạy tới
   * tiến độ hiện tại giống giao diện game.
   */
  const [displayedProgress, setDisplayedProgress] = useState(0);

  const textA = useRef<HTMLSpanElement>(null);

  const textB = useRef<HTMLSpanElement>(null);

  const audioContext = useRef<AudioContext | null>(null);

  const musicTimer = useRef<number | null>(null);

  const dateDropRef = useRef<HTMLDivElement>(null);

  const dateDrag = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    startOffsetX: number;
    startRopeHeight: number;
    minX: number;
    maxX: number;
    maxRopeHeight: number;
  } | null>(null);

  /* =========================
     COUNTDOWN
     ========================= */

  useEffect(() => {
    const updateTime = () => {
      setRemaining(getRemaining());
    };

    updateTime();

    const timer = window.setInterval(updateTime, 1000);

    return () => {
      window.clearInterval(timer);
    };
  }, []);

  /* =========================
     TEXT MORPH
     ========================= */

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) {
      return;
    }

    let frame = 0;

    const animationStart = performance.now();

    const loop = (now: number) => {
      const phase = ((now - animationStart) % 6200) / 6200;

      const triangle = phase < 0.5 ? phase * 2 : (1 - phase) * 2;

      const t = 0.5 - 0.5 * Math.cos(Math.PI * triangle);

      if (textA.current && textB.current) {
        textA.current.style.filter = `blur(${t * 12}px)`;

        textA.current.style.opacity = String(1 - t * 0.72);

        textB.current.style.filter = `blur(${(1 - t) * 12}px)`;

        textB.current.style.opacity = String(0.28 + t * 0.72);
      }

      frame = requestAnimationFrame(loop);
    };

    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
    };
  }, []);

  /* =========================
     REAL PROGRESS
     ========================= */

  const progress = useMemo(() => {
    const total = GRADUATION - START;

    const elapsed = total - remaining.distance;

    return Math.min(100, Math.max(0, (elapsed / total) * 100));
  }, [remaining.distance]);

  /*
   * Khi tiến độ thực thay đổi,
   * displayedProgress sẽ chạy tới vị trí mới.
   */
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setDisplayedProgress(progress);
    });

    return () => {
      cancelAnimationFrame(frame);
    };
  }, [progress]);

  /* Chỉ thỉnh thoảng cho nhân vật bật bong bóng động viên. */
  useEffect(() => {
    if (!progressMode) {
      setShowSpeech(false);
      return;
    }

    let timer: number;

    const hideAndSchedule = () => {
      setShowSpeech(false);

      const delay = 10_000 + Math.random() * 8_000;
      timer = window.setTimeout(showTemporarily, delay);
    };

    const showTemporarily = () => {
      setShowSpeech(true);
      timer = window.setTimeout(hideAndSchedule, 4_000);
    };

    timer = window.setTimeout(showTemporarily, 2_500);

    return () => {
      window.clearTimeout(timer);
    };
  }, [progressMode]);

  /*
   * Nhân vật nằm sát đầu thanh fill.
   * clamp giữ nhân vật luôn bên trong ô.
   */
  const studentPosition = `
    clamp(
      7px,
      calc(${displayedProgress}% - 55px),
      calc(100% - 102px)
    )
  `;

  /* Đuôi bong bóng bám vào phần đầu của nhân vật. */
  const speechPosition = `
    clamp(
      8px,
      calc(${displayedProgress}% - 25px),
      calc(100% - 210px)
    )
  `;

  /* =========================
     DRAGGABLE DATE BOARD
     ========================= */

  const startDateDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || !dateDropRef.current) {
      return;
    }

    const dropRect = dateDropRef.current.getBoundingClientRect();
    const boardRect = event.currentTarget.getBoundingClientRect();
    const baseLeft = dropRect.left - dateDrop.x;

    dateDrag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startOffsetX: dateDrop.x,
      startRopeHeight: dateDrop.ropeHeight,
      minX: 8 - baseLeft,
      maxX: window.innerWidth - 8 - baseLeft - dropRect.width,
      maxRopeHeight: Math.max(54, window.innerHeight - 70 - boardRect.height),
    };

    event.currentTarget.setPointerCapture(event.pointerId);
    setDateDrop((current) => ({
      ...current,
      dragging: true,
      hasBeenDragged: true,
    }));
  };

  const moveDateDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dateDrag.current;

    if (!drag || drag.pointerId !== event.pointerId) {
      return;
    }

    const nextX = drag.startOffsetX + event.clientX - drag.startX;
    const nextRopeHeight = drag.startRopeHeight + event.clientY - drag.startY;

    setDateDrop((current) => ({
      ...current,
      x: Math.min(drag.maxX, Math.max(drag.minX, nextX)),
      ropeHeight: Math.min(drag.maxRopeHeight, Math.max(24, nextRopeHeight)),
    }));
  };

  const stopDateDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dateDrag.current?.pointerId !== event.pointerId) {
      return;
    }

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    dateDrag.current = null;
    setDateDrop((current) => ({
      ...current,
      x: 0,
      ropeHeight: 54,
      dragging: false,
    }));
  };

  /* =========================
     MUSIC
     ========================= */

  const stopMusic = () => {
    if (musicTimer.current !== null) {
      window.clearInterval(musicTimer.current);

      musicTimer.current = null;
    }

    if (audioContext.current) {
      void audioContext.current.close();

      audioContext.current = null;
    }

    setMusicOn(false);
  };

  const toggleMusic = () => {
    if (musicOn) {
      stopMusic();
      return;
    }

    const AudioContextClass =
      window.AudioContext ||
      (
        window as typeof window & {
          webkitAudioContext: typeof AudioContext;
        }
      ).webkitAudioContext;

    const context = new AudioContextClass();

    audioContext.current = context;

    const notes = [261.63, 329.63, 392, 523.25, 392, 329.63];

    let noteIndex = 0;

    const playNote = () => {
      const oscillator = context.createOscillator();

      const gain = context.createGain();

      oscillator.type = "sine";

      oscillator.frequency.value = notes[noteIndex++ % notes.length];

      gain.gain.setValueAtTime(0.0001, context.currentTime);

      gain.gain.exponentialRampToValueAtTime(0.055, context.currentTime + 0.03);

      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        context.currentTime + 0.55,
      );

      oscillator.connect(gain).connect(context.destination);

      oscillator.start();

      oscillator.stop(context.currentTime + 0.58);
    };

    playNote();

    musicTimer.current = window.setInterval(playNote, 650);

    setMusicOn(true);
  };

  useEffect(() => {
    return () => {
      if (musicTimer.current !== null) {
        window.clearInterval(musicTimer.current);
      }

      if (audioContext.current) {
        void audioContext.current.close();
      }
    };
  }, []);

  const countdownItems = [
    {
      value: remaining.days,
      label: "Ngày",
    },
    {
      value: remaining.hours,
      label: "Giờ",
    },
    {
      value: remaining.minutes,
      label: "Phút",
    },
    {
      value: remaining.seconds,
      label: "Giây",
    },
  ];

  return (
    <>
      <CapyCursor />

      <svg className="filter-defs" aria-hidden="true">
        <defs>
          <filter id="threshold">
            <feColorMatrix
              type="matrix"
              values="
                1 0 0 0 0
                0 1 0 0 0
                0 0 1 0 0
                0 0 0 255 -140
              "
            />
          </filter>

          <clipPath id="portraitBlob" clipPathUnits="objectBoundingBox">
            <path
              d="
                M.84,.13
                C.98,.25,.95,.45,.91,.58
                C.98,.76,.78,.95,.6,.92
                C.43,1,.22,.91,.16,.74
                C.02,.64,.03,.4,.13,.27
                C.21,.08,.39,.02,.55,.09
                C.65,.02,.78,.05,.84,.13Z
              "
            />
          </clipPath>
        </defs>
      </svg>

      <section className="hero" aria-label="Thiệp mời lễ tốt nghiệp">
        <div className="sky-orb orb-one" />
        <div className="sky-orb orb-two" />

        <div className="cloud cloud-one" />
        <div className="cloud cloud-two" />
        <div className="cloud cloud-three" />

        <div className="graduation-particles" aria-hidden="true">
          <span>🎓</span>
          <span>💯</span>
          <span>🎓</span>
          <span>💯</span>
          <span>🎓</span>
          <span>💯</span>
        </div>

        <header className="topbar">
          <span className="mini-mark">Class of 2026</span>

          <span className="mini-date">15 · 08 · 2026</span>
        </header>

        <div className="hero-copy">
          <div
            className="stage"
            aria-label="
              Lễ Tốt Nghiệp,
              Graduation Ceremony
            "
          >
            <span ref={textA} id="textA">
              Graduation Ceremony
            </span>

            <span ref={textB} id="textB">
              Lễ Tốt Nghiệp
            </span>
          </div>

          <div className="name-stack" aria-label="Trần Bích Quyên">
            <h1 className="name-outline">Trần Bích Quyên</h1>

            <h1 className="name-gold">Trần Bích Quyên</h1>
          </div>

          <div
            className={`
              countdown-card
              ${progressMode ? "is-progress" : "is-clock"}
            `}
          >
            <button
              className="mode-toggle"
              type="button"
              onClick={() => setProgressMode((current) => !current)}
              aria-pressed={progressMode}
            >
              {progressMode ? "Xem đồng hồ" : "Xem hành trình"}
            </button>

            {!progressMode ? (
              <div className="time-grid" aria-live="polite">
                {countdownItems.map((item, index) => {
                  const gradientId = `time-cloud-gradient-${index}`;

                  return (
                    <div className="time-item" key={item.label}>
                      <svg
                        className="time-cloud"
                        viewBox="0 0 180 100"
                        aria-hidden="true"
                      >
                        <defs>
                          <linearGradient
                            id={gradientId}
                            x1="20"
                            y1="8"
                            x2="145"
                            y2="92"
                            gradientUnits="userSpaceOnUse"
                          >
                            <stop offset="0" stopColor="#ffffff" />

                            <stop offset="0.48" stopColor="#fce9f1" />

                            <stop offset="1" stopColor="#d9eff8" />
                          </linearGradient>
                        </defs>

                        <path
                          className="time-cloud-shadow"
                          d="
                              M28 88
                              C14 88 5 78 5 66
                              C5 54 14 45 27 42
                              C28 27 41 16 57 17
                              C68 5 88 4 101 16
                              C117 8 135 18 139 34
                              C156 35 170 48 170 64
                              C170 78 158 88 143 88
                              Z
                            "
                        />

                        <path
                          className="time-cloud-shape"
                          fill={`url(#${gradientId})`}
                          d="
                              M28 84
                              C14 84 7 75 7 64
                              C7 52 16 44 29 42
                              C30 27 43 17 58 18
                              C69 6 88 6 100 18
                              C115 10 133 19 136 35
                              C153 36 166 48 166 63
                              C166 76 155 85 141 85
                              Z
                            "
                        />

                        <path
                          className="time-cloud-highlight"
                          d="
                              M40 39
                              C46 25 62 20 74 24
                              C57 25 48 31 43 43
                              Z
                            "
                        />
                      </svg>

                      <strong>{pad(item.value)}</strong>

                      <span>{item.label}</span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="progress-scene">
                {showSpeech && (
                  <div
                    className={`speech ${
                      displayedProgress >= 70 ? "is-near-finish" : ""
                    }`}
                    role="status"
                    style={{ left: speechPosition }}
                  >
                    <span className="speech-action">RÁNG LÊN!</span>
                    Còn <strong>{remaining.days} ngày</strong> nữa thôi!
                  </div>
                )}

                <div className="game-progress">
                  <div className="game-progress-header">
                    <strong>{Math.round(displayedProgress)}%</strong>
                  </div>

                  <div className="game-track">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${displayedProgress}%`,
                      }}
                    >
                      <span className="progress-shine" />
                    </div>

                    <div className="game-ticks" aria-hidden="true">
                      {Array.from({ length: 11 }).map((_, index) => (
                        <i key={index} />
                      ))}
                    </div>

                    <div
                      className="student-runner"
                      style={{
                        left: studentPosition,
                      }}
                    >
                      <img
                        className="student-push"
                        src="/assets/student-push.png"
                        alt="
                          Nữ sinh mặc áo cử nhân
                          đang đẩy thanh tiến độ
                        "
                      />
                    </div>

                    <div className="finish-line" aria-hidden="true">
                      <span>🏁</span>
                    </div>

                    <div className="game-particles" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </div>
                  </div>

                  <div className="game-progress-footer">
                    <strong>
                      ĐÍCH ĐẾN
                      <small>08:00 · 15/08/2026</small>
                    </strong>
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            className="invite-button"
            type="button"
            onClick={() => {
              document.getElementById("invitation")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
          >
            Xem lời mời
            <span>↗</span>
          </button>
        </div>

        <div className="portrait-shell">
          <div className="portrait-halo" />

          <img
            src="/assets/graduate-photo.png"
            alt="
              Ảnh nhân vật chính
              trong lễ phục tốt nghiệp
            "
          />

          <span className="portrait-star star-one">✦</span>

          <span className="portrait-star star-two">✦</span>
        </div>

        <div
          ref={dateDropRef}
          className={`date-drop ${dateDrop.dragging ? "is-dragging" : ""} ${
            dateDrop.hasBeenDragged ? "has-been-dragged" : ""
          }`}
          style={{ transform: `translateX(${dateDrop.x}px)` }}
          aria-label="
            Ngày tốt nghiệp
            15 tháng 8 năm 2026
          "
        >
          <span
            className="date-rope"
            style={{ height: `${dateDrop.ropeHeight}px` }}
          />

          <div
            className="date-board"
            role="button"
            tabIndex={0}
            aria-label="Kéo bảng ngày tốt nghiệp"
            onPointerDown={startDateDrag}
            onPointerMove={moveDateDrag}
            onPointerUp={stopDateDrag}
            onPointerCancel={stopDateDrag}
          >
            <small>NGÀY TỐT NGHIỆP</small>

            <strong>15 / 08</strong>

            <span>2026</span>
          </div>
        </div>

        <aside
          className={`
            music-widget
            ${musicOn ? "playing" : ""}
          `}
        >
          <button
            type="button"
            onClick={toggleMusic}
            aria-label={musicOn ? "Tắt nhạc" : "Bật nhạc"}
          >
            {musicOn ? "❚❚" : "▶"}
          </button>

          <div>
            <small>NOW PLAYING</small>

            <strong>{musicOn ? "Graduation daydream" : "Bật nhạc nền"}</strong>
          </div>

          <span className="equalizer" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </aside>
      </section>
    </>
  );
}
