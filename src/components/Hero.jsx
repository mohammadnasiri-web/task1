import illustration from '../assets/illustration-1-clean.png'

export default function Hero() {
  return (
    <section className="hero" id="about">
      <div className="container hero__inner">
        <div className="hero__content">
          <h1 className="hero__title">
            Want anything to be easy with <span>LaslesVPN</span>.
          </h1>
          <p className="hero__text">
            Provide a network for all your needs with ease and fun using
            LaslesVPN discover interesting features from us.
          </p>
          <a href="#pricing" className="btn btn-primary">
            Get Started
          </a>
        </div>
        <div className="hero__media">
          <img src={illustration} alt="Person using LaslesVPN on laptop" />
        </div>
      </div>
    </section>
  )
}
