import React, { useRef, useEffect } from "react";
import gsap from "gsap";

function HeroText() {
  const omRef = useRef(null);
  const jaiswalRef = useRef(null);
  const vlineRef = useRef(null);
  const taglineRef = useRef(null);
  const yearRef = useRef(null);
  const cornerRef = useRef(null);
  const wrapRef = useRef(null);

  useEffect(() => {
    // Google Font inject
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:ital,wght@0,300;1,300&display=swap";
    document.head.appendChild(link);

    const tl = gsap.timeline({ delay: 0.15 });

    gsap.set([omRef.current, jaiswalRef.current], { yPercent: 110 });
    gsap.set([taglineRef.current, yearRef.current, cornerRef.current], {
      opacity: 0,
      y: 12,
    });
    gsap.set(vlineRef.current, { scaleY: 0, transformOrigin: "top" });

    tl.to(vlineRef.current, { scaleY: 1, duration: 1.1, ease: "expo.out" })
      .to(
        omRef.current,
        { yPercent: 0, duration: 1, ease: "expo.out" },
        "-=0.65",
      )
      .to(
        jaiswalRef.current,
        { yPercent: 0, duration: 1.1, ease: "expo.out" },
        "-=0.75",
      )
      .to(
        taglineRef.current,
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
        "-=0.5",
      )
      .to(
        [yearRef.current, cornerRef.current],
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
        "-=0.5",
      );

    // Mouse parallax
    const onMove = (e) => {
      const dx = (e.clientX / window.innerWidth - 0.5) * 2;
      const dy = (e.clientY / window.innerHeight - 0.5) * 2;
      gsap.to(omRef.current, {
        x: dx * 15,
        y: dy * 8,
        duration: 1.6,
        ease: "power2.out",
      });
      gsap.to(jaiswalRef.current, {
        x: dx * 8,
        y: dy * 5,
        duration: 2,
        ease: "power2.out",
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const onJaiswalEnter = () => {
    gsap.to(jaiswalRef.current, {
      color: "transparent",
      webkitTextStroke: "1.5px rgba(255,255,255,0.9)",
      letterSpacing: "0.04em",
      duration: 0.4,
      ease: "power2.out",
    });
    gsap.to(omRef.current, {
      color: "#ffffff",
      webkitTextStroke: "0px transparent",
      duration: 0.4,
    });
  };

  const onJaiswalLeave = () => {
    gsap.to(jaiswalRef.current, {
      color: "#ffffff",
      webkitTextStroke: "0px transparent",
      letterSpacing: "-0.01em",
      duration: 0.8,
      ease: "elastic.out(1, 0.5)",
    });
    gsap.to(omRef.current, {
      color: "transparent",
      webkitTextStroke: "1.5px rgba(255,255,255,0.85)",
      duration: 0.5,
    });
  };

  const onOmEnter = () => {
    gsap.to(omRef.current, {
      color: "#ffffff",
      webkitTextStroke: "0px transparent",
      letterSpacing: "0.12em",
      duration: 0.35,
      ease: "power2.out",
    });
  };

  const onOmLeave = () => {
    gsap.to(omRef.current, {
      color: "transparent",
      webkitTextStroke: "1.5px rgba(255,255,255,0.85)",
      letterSpacing: "0.06em",
      duration: 0.8,
      ease: "elastic.out(1, 0.5)",
    });
  };

  return (
    <div ref={wrapRef} style={{ paddingLeft: "28px", position: "relative" }}>
      {/* Vertical accent line */}
      <div
        ref={vlineRef}
        style={{
          position: "absolute",
          left: "-22px",
          top: 0,
          bottom: 0,
          width: "1px",
          background: "rgba(255,255,255,0.15)",
        }}
      />

      {/* Year vertical tag */}
      <div
        ref={yearRef}
        style={{
          position: "absolute",
          left: "-60px",
          top: "50%",
          transform: "translateY(-50%) rotate(-90deg)",
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 300,
          fontSize: "9px",
          letterSpacing: "0.35em",
          color: "rgba(255,255,255,0.3)",
          textTransform: "uppercase",
          whiteSpace: "nowrap",
        }}
      >
        2025 — Portfolio
      </div>

      {/* OM — outlined */}
      <div style={{ overflow: "hidden", lineHeight: 1 }}>
        <h1
          ref={omRef}
          onMouseEnter={onOmEnter}
          onMouseLeave={onOmLeave}
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(64px, 11vw, 160px)",
            lineHeight: 0.9,
            color: "transparent",
            WebkitTextStroke: "1.5px rgba(255,255,255,0.85)",
            letterSpacing: "0.06em",
            margin: 0,
            display: "inline-block",
            cursor: "default",
          }}
        >
          OM
        </h1>
      </div>

      {/* JAISWAL — filled bold */}
      <div style={{ overflow: "hidden", lineHeight: 1, marginTop: "-0.04em" }}>
        <h1
          ref={jaiswalRef}
          onMouseEnter={onJaiswalEnter}
          onMouseLeave={onJaiswalLeave}
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(80px, 17vw, 230px)",
            lineHeight: 0.88,
            color: "#ffffff",
            letterSpacing: "-0.01em",
            margin: 0,
            display: "inline-block",
            cursor: "default",
          }}
        >
          JAISWAL
        </h1>
      </div>

      {/* Tagline row */}
      <div
        ref={taglineRef}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "16px",
          marginTop: "clamp(10px, 2vw, 20px)",
        }}
      >
        <div
          style={{
            width: "clamp(30px,5vw,60px)",
            height: "1px",
            background: "rgba(255,255,255,0.3)",
          }}
        />
        <span
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontStyle: "italic",
            fontWeight: 300,
            fontSize: "clamp(10px, 1.1vw, 13px)",
            color: "rgba(255,255,255,0.45)",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          Frontend Developer
        </span>
        <div
          style={{
            width: "4px",
            height: "4px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.3)",
          }}
        />
        <span
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 300,
            fontSize: "clamp(10px, 1.1vw, 13px)",
            color: "rgba(255,255,255,0.45)",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          India
        </span>
      </div>
    </div>
  );
}

export default HeroText;
