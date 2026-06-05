export default function PageHero({
  eyebrow = "LUMIGEAR",
  title,
  description,
  image,
  compact = false
}) {
  return (
    <section className={compact ? "page-hero page-hero--compact" : "page-hero"}>
      {image ? <img className="page-hero__image" src={image} alt="" aria-hidden="true" /> : null}
      <div className="page-hero__shade" />
      <div className="container page-hero__content">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {description ? <p>{description}</p> : null}
      </div>
    </section>
  );
}
