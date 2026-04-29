import { ReactNode } from "react";

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`border border-sand bg-paper p-3 ${className}`}
    >
      {children}
    </div>
  );
}
