import type { ElementType, HTMLAttributes, ReactNode } from "react";

export function AnimatedCard({
  as: Component = "article",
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
      className={`animated-card${className ? ` ${className}` : ""}`}
    >
      {children}
    </Component>
  );
}
