const questions = [
  ['Can we start with a demo?', 'Yes. Once we agree on your brief, a tailored preview usually takes two to three working days, depending on scope and availability. You can review the direction with us before deciding whether to move ahead.'],
  ['How does the fixed quote work?', 'We use your brief and demo feedback to agree on what needs to be built. The quote is fixed once the scope is agreed. Store plans may have separate third-party fees for payments, delivery, messaging or licences.'],
  ['Can I combine services?', 'Yes. Select multiple services in the project planner and describe how they should work together. For example, you can pair a website with branding or connect an online store to your existing tools.'],
  ['What should I prepare before we start?', 'A short description of your business and what customers or your team should be able to do is enough to start. If you have a logo, photos, copy or an existing site, mention them in the brief so we can plan around what you already have.'],
  ['What happens after launch?', 'Website and store plans include admin training and support, so your team can manage day-to-day updates. Ongoing care can cover content changes, maintenance and hosting or domain renewals.']
];

export default function Closing() {
  return <>
    <section id="faq" className="wrap faq">
      <div className="faqIntro">
        <p className="eyebrow">COMMON QUESTIONS</p>
        <h2>Before we <em>start.</em></h2>
        <p>What to expect from your first brief through launch and ongoing support.</p>
        <a className="textlink" href="mailto:info@dormientdigital.com?subject=Project%20question">Ask us a question <span aria-hidden="true">↗</span></a>
      </div>
      <div className="faqList">
        {questions.map(([question, answer], index) => (
          <details key={question} name="project-faq" open={index === 0}>
            <summary>{question}<span className="faqIndicator" aria-hidden="true" /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  </>;
}

export function SiteFooter() {
  return <footer className="siteFooter">
    <div className="wrap footerGrid">
      <div className="footerIdentity">
        <a className="brand" href="#top"><img src="/mark.png" alt="" /> DORMIENT <b>DIGITAL</b></a>
        <p>Websites, online stores and custom software.</p>
      </div>
      <div className="footerLinks" aria-label="Explore">
        <a href="#services">Services</a>
        <a href="#showcase">Selected work</a>
        <a href="#pricing">Plans & pricing</a>
      </div>
      <div className="footerContact">
        <a className="action" href="#builder">Start a project <span aria-hidden="true">↗</span></a>
        <a href="mailto:info@dormientdigital.com">info@dormientdigital.com</a>
      </div>
    </div>
  </footer>;
}
