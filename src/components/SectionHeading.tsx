import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  align?: "left" | "center";
  id?: string;
}

export default function SectionHeading({ children, align = "left", id }: Props) {
  return (
    <div className={`section-heading align-${align}`}>
      <h2 id={id}>{children}</h2>
      <span className="divider" aria-hidden="true" />
    </div>
  );
}
