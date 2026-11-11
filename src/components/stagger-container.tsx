import type { ElementType, HTMLAttributes, ReactNode } from "react";

export function StaggerContainer({
  as: Component = "div",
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
      className={`stagger-container${className ? ` ${className}` : ""}`}
    >
      {children}
    </Component>
  );
}
