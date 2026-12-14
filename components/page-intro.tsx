import type { ReactNode } from "react";

type Props = { eyebrow: string; title: ReactNode; intro: string; index?: string };

export function PageIntro({ eyebrow, title, intro, index }: Props) {
  return (
    <section className="page-intro page-width">
      <p className="eyebrow"><span>{index ?? ""}</span>{eyebrow}</p>
      <h1>{title}</h1>
      <p className="page-intro-copy">{intro}</p>
    </section>
  );
}
