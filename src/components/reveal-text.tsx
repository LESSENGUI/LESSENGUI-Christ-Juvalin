import type { ElementType, HTMLAttributes, ReactNode } from "react";

export function RevealText({
  as: Component = "span",
  className = "",
  children,
  ...props
}: HTMLAttributes<HTMLElement> & {
  as?: ElementType;
  children?: ReactNode;
}) {
  return (
    <Component
      {...props}
      className={`reveal-text${className ? ` ${className}` : ""}`}
    >
      {children}
    </Component>
  );
}
