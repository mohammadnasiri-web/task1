import worldMap from '../assets/huge-global-clean.png'

const sponsors = [
  { name: 'Netflix', className: 'sponsor-netflix' },
  { name: 'reddit', className: 'sponsor-reddit' },
  { name: 'amazon', className: 'sponsor-amazon' },
  { name: 'discord', className: 'sponsor-discord' },
  { name: 'spotify', className: 'sponsor-spotify' },
]

export default function Network() {
  return (
    <section className="network">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">
            Huge Global Network
            <br />
            of Fast VPN
          </h2>
          <p className="section-desc">
            See <strong>LaslesVPN</strong> everywhere to make it easier for you
            when you move locations.
          </p>
        </div>

        <div className="network__map">
          <img src={worldMap} alt="LaslesVPN global network map" />
        </div>

        <div className="network__sponsors">
          {sponsors.map((s) => (
            <div key={s.name} className={`sponsor ${s.className}`} aria-label={s.name}>
              {s.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
