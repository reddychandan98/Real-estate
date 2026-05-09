import './Hero.css';

const Hero = () => {
  return (
    <section className="hero fade-in" id="hero">
      <div className="hero__bg">
        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1800&q=85"
          alt="Luxury interior"
          className="hero__bg-img"
        />
        <div className="hero__overlay" />
      </div>

      <div className="hero__content">
        <p className="hero__eyebrow">Est. 2018 · Hyderabad</p>

        <h1 className="hero__heading">
          Homes of <br />
          <em>Rare Distinction</em>
        </h1>

        <p className="hero__sub">
          We curate an intimate portfolio of exceptional properties
          <br />
          for those who refuse to compromise.
        </p>

        <div className="hero__actions">
          <a href="#properties" className="hero__btn hero__btn--primary">
            View Collection
          </a>

          <a href="#contact" className="hero__btn hero__btn--ghost">
            Private Consultation
          </a>
        </div>
      </div>

      <div className="hero__scroll-hint">
        <div className="hero__scroll-line" />
        <span>Scroll</span>
      </div>

      <div className="hero__badge">
        <span className="hero__badge-num">200+</span>
        <span className="hero__badge-label">
          Properties
          <br />
          Placed
        </span>
      </div>
    </section>
  );
};

export default Hero;