import { FAQ } from "@/seo";

/**
 * Common questions. Native <details> so every answer is in the HTML even when
 * closed: search engines and AI crawlers read it, and it matches the FAQPage
 * structured data built from the same list in src/seo.ts.
 */
const Faq = () => (
  <section id="faq" className="lb-wrap lb-faq" aria-labelledby="faq-title">
    <div className="lb-faq-head">
      <p className="lb-label">Questions</p>
      <h2 id="faq-title" className="lb-display lb-h2">
        Good to know.
      </h2>
    </div>
    <div className="lb-faq-list">
      {FAQ.map(({ q, a }) => (
        <details key={q} className="lb-faq-item">
          <summary>
            <h3>{q}</h3>
            <span className="lb-faq-mark" aria-hidden="true" />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  </section>
);

export default Faq;
