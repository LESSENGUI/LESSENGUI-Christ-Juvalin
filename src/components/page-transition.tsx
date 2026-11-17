"use client";

import { usePathname } from "next/navigation";
import { type HTMLAttributes, useEffect, useRef, useState } from "react";

export function PageTransition({
  children,
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  const pathname = usePathname();
  const [isReady, setIsReady] = useState(true);
  const previousPathname = useRef(pathname);

  useEffect(() => {
    if (previousPathname.current === pathname) {
      return;
    }

    previousPathname.current = pathname;
    setIsReady(false);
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
