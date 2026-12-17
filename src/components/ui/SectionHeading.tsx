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
    <div
      className={
        align === "center" ? "page-section-heading page-section-heading--center" : "max-w-2xl"
      }
    >
      {eyebrow ? <p className="page-section-eyebrow">{eyebrow}</p> : null}
      <h2 id={id} className="page-h2">
        {title}
        {accent ? (
          <>
            {" "}
            <span className="page-h2__accent">{accent}</span>
          </>
        ) : null}
      </h2>
      {description ? (
        <p
          className={`page-section-heading__desc ${
            align === "center" ? "sm:mx-auto" : ""
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}