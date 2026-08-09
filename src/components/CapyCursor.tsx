"use client";

import { useEffect, useRef } from "react";
import "./CapyCursor.css";

export default function CapyCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;

    if (!cursor || window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const handleMove = (event: PointerEvent) => {
      cursor.classList.add("is-visible");

      cursor.style.transform = `
        translate3d(
          ${event.clientX + 8}px,
          ${event.clientY + 8}px,
          0
        )
      `;
    };

    const handleHover = (event: PointerEvent) => {
      const target = event.target as HTMLElement;

      const isClickable = Boolean(
        target.closest(
          "a, button, input, textarea, select, label, [role='button']",
        ),
      );

      cursor.classList.toggle("is-pointer", isClickable);
    };

    const handleDown = () => {
      cursor.classList.add("is-clicking");
    };

    const handleUp = () => {
      cursor.classList.remove("is-clicking");
    };

    const handleLeave = () => {
      cursor.classList.remove("is-visible");
    };

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerover", handleHover);
    window.addEventListener("pointerdown", handleDown);
    window.addEventListener("pointerup", handleUp);
    document.documentElement.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerover", handleHover);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <div ref={cursorRef} className="capy-custom-cursor" aria-hidden="true">
      <img
        className="capy-normal"
        src="/assets/cute-capybara-pack_cropped.png"
        alt=""
      />

      <img
        className="capy-pointer"
        src="/assets/cute-capybara-pack_cropped.png"
        alt=""
      />
    </div>
  );
}
