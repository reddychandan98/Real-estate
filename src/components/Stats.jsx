import './Stats.css';

const STATS = [
  { num: '₹2,400+', label: 'Crores in Sales' },
  { num: '200+',    label: 'Homes Placed' },
  { num: '98%',     label: 'Client Retention' },
  { num: '8',       label: 'Years of Excellence' },
];

const Stats = () => (
  <section className="stats">
    <div className="stats__inner">
      <div className="stats__text">
        <p className="stats__eyebrow">Why Maison</p>
        <h2 className="stats__heading">
          A Legacy Built on <em>Trust & Taste</em>
        </h2>
        <p className="stats__desc">
          From intimate apartments to sprawling estates, Maison has shaped
          Hyderabad's luxury real estate landscape with discretion and expertise
          that cannot be replicated.
        </p>
        <a href="#contact" className="stats__link">
          Our Story
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>
      </div>

      <div className="stats__grid">
        {STATS.map(({ num, label }) => (
          <div className="stats__card" key={label}>
            <span className="stats__num">{num}</span>
            <span className="stats__label">{label}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Stats;
