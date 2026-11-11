import type { ElementType, HTMLAttributes, ReactNode } from "react";

export function AnimatedSection({
  as: Component = "section",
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
      className={`animated-section${className ? ` ${className}` : ""}`}
    >
      {children}
    </Component>
  );
}

export const ScrollReveal = AnimatedSection;
