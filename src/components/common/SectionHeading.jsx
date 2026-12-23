function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}) {
  return (
    <div className="yc-section-heading">
      {eyebrow && (
        <span className="yc-eyebrow">
          {eyebrow}
        </span>
      )}

      <h2 className="yc-section-title">
        {title}
      </h2>

      {description && (
        <p
          className={`yc-section-description ${
            light ? "text-light opacity-75" : ""
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;