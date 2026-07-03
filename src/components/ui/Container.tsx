import type { ElementType, ReactNode } from "react";

type ContainerProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
};

/** Centered, width-capped wrapper used across all sections. */
export function Container({ as: Tag = "div", children, className }: ContainerProps) {
  return (
    <Tag className={`mx-auto w-full max-w-6xl px-6 ${className ?? ""}`}>
      {children}
    </Tag>
  );
}
