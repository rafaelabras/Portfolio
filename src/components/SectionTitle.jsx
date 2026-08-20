export function SectionTitle({ children, subtitle }) {
  return (
    <div className="section-heading">
      <h2>{children}</h2>
      <span className="heading-line" aria-hidden="true" />
      {subtitle ? <p>{subtitle}</p> : null}
    </div>
  );
}

