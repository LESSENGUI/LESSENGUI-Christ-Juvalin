import type { ElementType, HTMLAttributes, ReactNode } from "react";

export function AnimatedHeading({
  as: Component = "h2",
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
      className={`animated-heading${className ? ` ${className}` : ""}`}
    >
      {children}
    </Component>
  );
}
