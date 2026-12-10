import { ABOUT, METHOD, TIMELINE } from '../data/content';

export default function About() {
  return (
    <div className="wrap">
      <div className="about">
        <div className="about-copy" data-reveal>
          <p className="label">
            <span className="label-tag">03</span>Sobre
          </p>
          <h2 id="sobre-title" className="display">
            Movido pela vontade de <span className="accent">aprender</span>
          </h2>
          {ABOUT.map(text => (
            <p key={text.slice(0, 24)}>{text}</p>
          ))}
        </div>
        <ol className="timeline" aria-label="Experiência e formação" data-reveal>
          {TIMELINE.map(item => (
            <li key={item.t}>
              <span className="when">{item.when}</span>
              <div>
                <h3>{item.t}</h3>
                <p>{item.p}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="method" data-reveal>
        <div className="method-title">
          <h3 id="metodo-title" className="label">
            Como eu resolvo um chamado
          </h3>
          <span className="label">5 passos</span>
        </div>
        <ol className="method-steps" aria-labelledby="metodo-title">
        {METHOD.map((step, i) => (
          <li key={step.t}>
            <span className="label-tag num">{String(i + 1).padStart(2, '0')}</span>
            <h4 className="method-step">{step.t}</h4>
            <p>{step.p}</p>
          </li>
        ))}
        </ol>
      </div>
    </div>
  );
}
