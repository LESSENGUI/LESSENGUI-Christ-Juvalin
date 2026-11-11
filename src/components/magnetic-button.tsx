"use client";

import {
  type ButtonHTMLAttributes,
  type MouseEvent,
  useRef,
} from "react";

export function MagneticButton({
  className = "",
  children,
  onMouseMove,
  onMouseLeave,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  const ref = useRef<HTMLButtonElement>(null);

  function handlePointerMove(event: MouseEvent<HTMLButtonElement>) {
    if (!ref.current) {
      return;
    }

    const bounds = ref.current.getBoundingClientRect();
    const offsetX = event.clientX - bounds.left - bounds.width / 2;
    const offsetY = event.clientY - bounds.top - bounds.height / 2;

    ref.current.style.setProperty("--magnetic-x", `${offsetX * 0.18}px`);
    ref.current.style.setProperty("--magnetic-y", `${offsetY * 0.18}px`);
    onMouseMove?.(event);
  }

  function handlePointerLeave(event: MouseEvent<HTMLButtonElement>) {
    ref.current?.style.removeProperty("--magnetic-x");
    ref.current?.style.removeProperty("--magnetic-y");
    onMouseLeave?.(event);
  }

  return (
    <button
      {...props}
      ref={ref}
      className={`magnetic-button${className ? ` ${className}` : ""}`}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
    >
      {children}
    </button>
  );
}
