import MotionReveal from "@/components/MotionReveal";

const sectors = [
  { name: "Technology & SaaS", description: "Digital products, software platforms, and technology modernization." },
  { name: "E-commerce & Retail", description: "Customer experiences, digital storefronts, and online growth." },
  { name: "Healthcare & Wellness", description: "Thoughtful digital experiences, data workflows, and operational support." },
  { name: "Education & Skill Development", description: "Learning platforms, training ecosystems, and community products." },
  { name: "Finance & Professional Services", description: "Digital workflows, client experiences, and business operations." },
  { name: "Manufacturing & Logistics", description: "Process digitization, structured data, and corporate technology support." },
];

const engagementAreas = [
  { name: "Web & Software", description: "Websites, web applications, and internal tools." },
  { name: "AI & Data", description: "LLM training, data preparation, and analytics workflows." },
  { name: "Digital Growth", description: "SEO, content, social media, and performance marketing." },
  { name: "Corporate Delivery", description: "Structured technology engagements with clear governance." },
];

export default function SectorCharts() {
  return (
    <section className="section" id="sectors">
      <div className="container">
        <MotionReveal>
          <div className="section-heading-row">
            <h2 className="section-title">Software services designed around real business needs.</h2>
            <p className="section-sub">Our service model is designed to support organizations across multiple sectors with technology, data, and digital solutions adapted to their workflows.</p>
          </div>
        </MotionReveal>

        <div className="sector-layout">
          <MotionReveal>
            <h3 className="sector-heading">Sectors we serve</h3>
            <ul className="sector-list">
              {sectors.map((sector) => (
                <li className="sector-item" key={sector.name}>
                  <h4>{sector.name}</h4>
                  <p>{sector.description}</p>
                </li>
              ))}
            </ul>
          </MotionReveal>

          <MotionReveal>
            <h3 className="sector-heading">Engagement areas</h3>
            <ul className="sector-list">
              {engagementAreas.map((area) => (
                <li className="sector-item" key={area.name}>
                  <h4>{area.name}</h4>
                  <p>{area.description}</p>
                </li>
              ))}
            </ul>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
