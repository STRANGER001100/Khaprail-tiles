import Reveal from "./Reveal";

interface Props {
  eyebrow: string;
  title: string;
  subtitle?: string;
  light?: boolean;
  center?: boolean;
}

export default function SectionHeading({ eyebrow, title, subtitle, light, center = true }: Props) {
  return (
    <Reveal className={`mb-14 ${center ? "mx-auto text-center" : ""} max-w-3xl`}>
      <div className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] ${light ? "bg-white/10 text-terracotta-light" : "bg-terracotta/10 text-terracotta-dark dark:bg-terracotta/15 dark:text-terracotta-light"}`}>
        <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
        {eyebrow}
      </div>
      <h2 className={`mt-5 font-display text-4xl font-bold leading-tight sm:text-5xl ${light ? "text-sand" : "text-charcoal dark:text-sand"}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mx-auto mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${light ? "text-sand/70" : "text-charcoal/65 dark:text-sand/65"}`}>
          {subtitle}
        </p>
      )}
      <div className="section-heading-underline mx-auto mt-6 h-[3px] w-24 rounded-full" />
    </Reveal>
  );
}
