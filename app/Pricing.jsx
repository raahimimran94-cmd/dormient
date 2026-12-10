'use client';

import { useState } from 'react';

const categories = [
  { label: 'Websites', service: 'Website', included: 'Mobile layouts, search-friendly setup, first-year hosting and domain, SSL, admin training and support.', plans: [
    ['Starter', 'Get your business online.', '10', ['Up to 6 pages', 'Mobile-friendly design', 'Contact form and WhatsApp', 'Maps and social links', 'Easy-to-update content']],
    ['Growth', 'Give customers more ways to connect.', '20', ['Up to 15 pages', 'Custom website design', 'Smarter forms and enquiry tools', 'Blog, FAQs and testimonials', 'Booking, chat or CRM options']],
    ['Premium', 'Build around your workflows.', '35–45', ['Custom page structure', 'Custom content management', 'Advanced lead workflows', 'System and API integrations', 'Multilingual options']]
  ] },
  { label: 'Online stores', service: 'Online store', included: 'Mobile-ready shop, first-year hosting and domain, SSL, initial product import, admin training and support. Third-party fees may apply.', plans: [
    ['Shop Starter', 'Start taking orders.', '15', ['Up to 150 products', 'Cart and checkout', 'One payment gateway', 'Basic shipping setup', 'Order and customer management']],
    ['Shop Growth', 'Expand your products and options.', '25–30', ['Up to 2,500 products', 'Product variations', 'Promotions and discounts', 'More payment and delivery options', 'Enhanced order management']],
    ['Shop Enterprise', 'Run a larger or more complex store.', '45–55', ['Custom catalogue', 'Bundles and marketplace options', 'Advanced roles and reporting', 'Warehouse, POS or supplier links', 'Tailored automations']]
  ] },
  { label: 'Branding', service: 'Branding', included: 'Design starts once the brief is agreed. Premium includes unlimited revisions for three weeks.', plans: [
    ['Logo Basic', 'Get the essentials.', '3', ['2 initial concepts', '2 revision rounds', 'Final logo files']],
    ['Logo Standard', 'Pair your logo with stationery.', '5', ['3 initial concepts', '3 revision rounds', 'Logo and basic stationery']],
    ['Logo Premium', 'Build a complete identity kit.', '10', ['5 initial concepts', 'Unlimited revisions for 3 weeks', 'Expanded logo and social kit']]
  ] }
];

export default function Pricing({ onSelect }) {
  const [active, setActive] = useState(0);
  const category = categories[active];
  return (
    <section id="pricing" className="pricing">
      <div className="wrap">
        <div className="pricingHeading">
          <p className="eyebrow">PLANS & PRICING</p>
          <h2>Pick a plan. <em>Get a fixed quote.</em></h2>
          <p>Start with a free tailored demo. Get a fixed quote once we agree on the scope.</p>
          <div className="pricingSwitch" role="group" aria-label="Plan category">
            {categories.map(({ label }, index) => <button type="button" key={label} aria-pressed={active === index} onClick={() => setActive(index)}>{label}</button>)}
          </div>
        </div>
        <div className="planGrid" key={category.label}>
          {category.plans.map(([name, description, days, features], index) => (
            <article className={index === 1 ? 'planCard featuredPlan' : 'planCard'} key={name}>
              <div className="planTop"><span className="planOrb" aria-hidden="true" />{index === 1 && <span className="planBadge">Recommended</span>}</div>
              <h3>{name}</h3><p>{description}</p>
              <div className="planEstimate"><small>Typical turnaround</small><strong>{days}</strong> <span>workdays</span></div>
              <ul>{features.map(feature => <li key={feature}>{feature}</li>)}</ul>
              <a className="action" href="#builder" onClick={() => onSelect({ plan: name, service: category.service })}>Choose {name} <span aria-hidden="true">↗</span></a>
            </article>
          ))}
        </div>
        <p className="planIncluded"><strong>Included with {category.label.toLowerCase()}</strong> {category.included}</p>
      </div>
    </section>
  );
}
