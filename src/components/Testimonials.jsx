import { useState } from 'react';
import { testimonials } from '../data/properties';
import './Testimonials.css';

const Testimonials = () => {
  const [active, setActive] = useState(0);
  const t = testimonials[active];

  return (
    <section className="testimonials" id="about">
      <div className="testimonials__inner">
        <p className="testimonials__eyebrow">Client Stories</p>
        <h2 className="testimonials__heading">
          What Our Clients <em>Say</em>
        </h2>

        <div className="testimonials__stage">
          <div className="testimonials__quote-mark">"</div>
          <blockquote className="testimonials__quote" key={active}>
            {t.quote}
          </blockquote>
          <div className="testimonials__author">
            <div className="testimonials__avatar">{t.avatar}</div>
            <div>
              <p className="testimonials__name">{t.name}</p>
              <p className="testimonials__role">{t.role}</p>
            </div>
          </div>
        </div>

        <div className="testimonials__dots">
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`testimonials__dot ${i === active ? 'testimonials__dot--active' : ''}`}
              onClick={() => setActive(i)}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="testimonials__image-side">
        <img
          src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=900&q=80"
          alt="Luxury home"
          className="testimonials__image"
        />
        <div className="testimonials__image-caption">
          <span>Villa Serena · Banjara Hills</span>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
