export default function SectionHead({ index, label, id, children, sub }) {
  return (
    <div className="section-head" data-reveal>
      <p className="label">
        <span className="label-tag">{index}</span>
        {label}
      </p>
      <h2 id={id} className="display">
        {children}
      </h2>
      {sub ? <p>{sub}</p> : null}
    </div>
  );
}
