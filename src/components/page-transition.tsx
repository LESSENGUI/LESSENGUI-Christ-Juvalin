"use client";

import { usePathname } from "next/navigation";
import { type HTMLAttributes, useEffect, useState } from "react";

export function PageTransition({
  children,
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  const pathname = usePathname();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setIsReady(true));
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return (
    <div
      {...props}
      data-route={pathname}
      className={`page-transition${isReady ? " is-ready" : ""}${className ? ` ${className}` : ""}`}
    >
      {children}
    </div>
  );
}
