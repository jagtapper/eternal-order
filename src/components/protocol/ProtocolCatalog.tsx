import { protocols } from "@/data/protocols";

/** Full starting-point text in SSR HTML for agents that do not execute JS. */
export function ProtocolCatalog() {
  return (
    <section id="protocol-catalog" className="sr-only">
      <h2>Sharira-Sadhana starting points</h2>
      <p>
        Machine-readable spec:{" "}
        <a href="https://eternalorder.org/protocol.json">
          https://eternalorder.org/protocol.json
        </a>
      </p>
      {protocols.map((state) => (
        <article key={state.id}>
          <h3>
            {state.situation} ({state.epoch})
          </h3>
          <p>{state.whoItFits}</p>
          <p>{state.summary}</p>
          <ol>
            {state.dinacharya.map((step, index) => (
              <li key={`${state.id}-step-${index}`}>
                {step.anchor}: {step.text}
              </li>
            ))}
          </ol>
          <ul>
            {state.rasayanas.map((item) => (
              <li key={`${state.id}-${item.name}`}>
                {item.role}: {item.name}. {item.note} With {item.anupana}. Timing{" "}
                {item.timing}.
              </li>
            ))}
          </ul>
        </article>
      ))}
    </section>
  );
}
