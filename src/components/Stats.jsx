import userIcon from '../assets/user-clean.png'
import locationIcon from '../assets/location-clean.png'
import serverIcon from '../assets/server-clean.png'

const stats = [
  { icon: userIcon, value: '90+', label: 'Users' },
  { icon: locationIcon, value: '30+', label: 'Locations' },
  { icon: serverIcon, value: '50+', label: 'Servers' },
]

export default function Stats() {
  return (
    <section className="stats">
      <div className="container">
        <div className="stats__card">
          {stats.map((item, i) => (
            <div key={item.label} className="stats__item">
              {i > 0 && <div className="stats__divider" aria-hidden="true" />}
              <div className="stats__icon">
                <img src={item.icon} alt="" />
              </div>
              <div>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
