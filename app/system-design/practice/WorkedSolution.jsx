function FlowDiagram({ id, paths, caption }) {
  return (
    <figure className="architecture-diagram design-flow-diagram" aria-labelledby={`${id}-caption`}>
      {paths.map(({ label, stages }) => (
        <div className="design-flow-path" key={label}>
          <h4>{label}</h4>
          <ol className="design-flow-stages" role="list">
            {stages.map((nodes, index) => (
              <li className="design-flow-stage" key={nodes[0].name}>
                {nodes.map(({ name, detail }) => (
                  <div className="architecture-diagram-item" key={name}>
                    <strong>{name}</strong>
                    <span>{detail}</span>
                  </div>
                ))}
                {index < stages.length - 1 ? <span className="design-flow-arrow" aria-hidden="true">→</span> : null}
              </li>
            ))}
          </ol>
        </div>
      ))}
      <figcaption id={`${id}-caption`}>{caption}</figcaption>
    </figure>
  );
}

export default function WorkedSolution({ solution }) {
  return (
    <section aria-labelledby="worked-solution-title">
      <h2 id="worked-solution-title">Worked solution</h2>
      <details className="panel design-prompt worked-solution">
        <summary>Compare three designs</summary>
        <p>{solution.intro}</p>
        {solution.designs.map(({ id, title, summary, paths, caption, notes }) => (
          <section className="worked-design" key={id} aria-labelledby={id}>
            <h3 id={id}>{title}</h3>
            <p>{summary}</p>
            <FlowDiagram id={id} paths={paths} caption={caption} />
            <dl className="design-notes">
              {notes.map(({ label, text }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
        <section aria-labelledby="solution-sources">
          <h3 id="solution-sources">Further reading</h3>
          <ul className="architecture-steps">
            {solution.sources.map(({ label, href }) => <li key={href}><a href={href}>{label}</a></li>)}
          </ul>
        </section>
      </details>
    </section>
  );
}
