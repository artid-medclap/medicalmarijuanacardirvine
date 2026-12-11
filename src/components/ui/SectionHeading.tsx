type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  accent?: string;
  description?: string;
  align?: "left" | "center";
  id?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = "center",
  id,
}: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-4xl text-center" : "max-w-2xl"}>
      {eyebrow ? <p className="eyebrow-pill">{eyebrow}</p> : null}
      <h2
        id={id}
        className="text-balance text-3xl font-semibold tracking-tight text-text sm:text-[2.5rem] sm:leading-tight"
      >
        {title}
        {accent ? (
          <>
            {" "}
            <span className="text-primary">{accent}</span>
          </>
        ) : null}
      </h2>
      {description ? (
        <p
          className={`mt-5 max-w-3xl text-base leading-relaxed text-text-muted sm:text-lg sm:leading-8 ${
            align === "center" ? "sm:mx-auto" : ""
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
