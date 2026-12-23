import InfoPage from "../components/common/InfoPage";
import faqData from "../data/faqData";

function FAQ() {
  return (
    <InfoPage
      eyebrow="HELP & ANSWERS"
      title="Frequently asked questions"
      intro="A few useful details about working together. If you have a question that is not covered here, get in touch."
    >
      <div className="yc-faq-list">
        {faqData.map((item) => (
          <details className="yc-faq-item" key={item.question}>
            <summary>
              <span>{item.question}</span>
              <span className="yc-faq-category">{item.category}</span>
            </summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
      <p className="yc-info-cta">
        Still have a question? <a href="/contact">Start a conversation</a>.
      </p>
    </InfoPage>
  );
}

export default FAQ;
