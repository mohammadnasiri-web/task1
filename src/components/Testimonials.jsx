import { useRef, useState } from 'react'

const reviews = [
  {
    name: 'Viezh Robert',
    place: 'Warsaw, Poland',
    rating: '4.5',
    text: '“Wow... I am very happy to use this VPN, it turned out to be more than my expectations and so far there have been no problems. LaslesVPN always the best”.',
    color: '#FFECEC',
  },
  {
    name: 'Yessica Christy',
    place: 'Shanxi, China',
    rating: '4.5',
    text: '“I like it because I like to travel far and still can connect with high speed.”.',
    color: '#E8F3FF',
  },
  {
    name: 'Kim Young Jou',
    place: 'Seoul, South Korea',
    rating: '4.5',
    text: '“This is very unusual for my business that currently requires a virtual private network that has high security.”.',
    color: '#FFF4E6',
  },
]

function Star() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 1.5L9.9 5.7L14.5 6.3L11.1 9.4L12 14L8 11.8L4 14L4.9 9.4L1.5 6.3L6.1 5.7L8 1.5Z"
        fill="#FEA250"
      />
    </svg>
  )
}

export default function Testimonials() {
  const trackRef = useRef(null)
  const [active, setActive] = useState(0)

  const scrollTo = (index) => {
    const track = trackRef.current
    if (!track) return
    const card = track.children[index]
    if (!card) return
    card.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' })
    setActive(index)
  }

  const next = () => scrollTo(Math.min(active + 1, reviews.length - 1))
  const prev = () => scrollTo(Math.max(active - 1, 0))

  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">
            Trusted by Thousands of
            <br />
            Happy Customer
          </h2>
          <p className="section-desc">
            These are the stories of our customers who have joined us with great
            pleasure when using this crazy feature.
          </p>
        </div>

        <div className="testimonials__track" ref={trackRef}>
          {reviews.map((review, index) => (
            <article
              key={review.name}
              className={`testimonials__card ${active === index ? 'is-active' : ''}`}
            >
              <div className="testimonials__header">
                <div className="testimonials__person">
                  <div
                    className="testimonials__avatar"
                    style={{ background: review.color }}
                  >
                    {review.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </div>
                  <div>
                    <h3>{review.name}</h3>
                    <p>{review.place}</p>
                  </div>
                </div>
                <div className="testimonials__rating">
                  <span>{review.rating}</span>
                  <Star />
                </div>
              </div>
              <p className="testimonials__text">{review.text}</p>
            </article>
          ))}
        </div>

        <div className="testimonials__controls">
          <div className="testimonials__dots">
            {reviews.map((_, i) => (
              <button
                key={i}
                className={active === i ? 'is-active' : ''}
                aria-label={`Go to review ${i + 1}`}
                onClick={() => scrollTo(i)}
              />
            ))}
          </div>
          <div className="testimonials__arrows">
            <button aria-label="Previous" onClick={prev} disabled={active === 0}>
              ←
            </button>
            <button
              aria-label="Next"
              onClick={next}
              disabled={active === reviews.length - 1}
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
