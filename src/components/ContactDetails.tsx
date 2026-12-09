import { company, isProduction } from '@/content/site'

import { Icon } from './Icon'
import { Confirmed } from './Placeholder'

/**
 * External map link instead of an embedded map (brief section 08: "Karte nur datenschutzkonform,
 * bevorzugt externer Kartenlink"). Nothing is loaded from a map provider until the visitor clicks.
 */
export function mapLink(): string | null {
  const { street, postalCode, city } = company.address
  if (!street || !postalCode) return null
  const q = encodeURIComponent(`${street}, ${postalCode} ${city}`)
  return `https://www.openstreetmap.org/search?query=${q}`
}

export type ContactLabels = {
  phone: string
  fax: string
  email: string
  address: string
  officeHours: string
  showMap: string
  mapNewTab: string
}

/**
 * Confirmed contact details. Rows without a confirmed value are hidden on the live site
 * (and shown as yellow placeholders on staging). Fax only appears once a number is set.
 * Office hours are entered in German in site.ts and shown as written.
 */
export function ContactDetails({
  labels,
  showMapLink = false,
}: {
  labels: ContactLabels
  showMapLink?: boolean
}) {
  const { street, postalCode, city } = company.address
  const map = showMapLink ? mapLink() : null

  return (
    <ul className="contact-list">
      {(company.phone || !isProduction) && (
        <li>
          <span className="ic">
            <Icon name="phone" />
          </span>
          <div>
            <small>{labels.phone}</small>
            <Confirmed value={company.phone} label="Festnetznummer">
              <a href={`tel:${company.phoneHref}`}>{company.phone}</a>
            </Confirmed>
          </div>
        </li>
      )}
      {company.fax && (
        <li>
          <span className="ic">
            <Icon name="phone" />
          </span>
          <div>
            <small>{labels.fax}</small>
            {company.fax}
          </div>
        </li>
      )}
      {(company.email || !isProduction) && (
        <li>
          <span className="ic">
            <Icon name="mail" />
          </span>
          <div>
            <small>{labels.email}</small>
            <Confirmed value={company.email} label="E-Mail-Adresse">
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </Confirmed>
          </div>
        </li>
      )}
      <li>
        <span className="ic">
          <Icon name="pin" />
        </span>
        <div>
          <small>{labels.address}</small>
          <address>
            {company.name}
            <br />
            <Confirmed value={street} label="Geschäftsanschrift">
              {street}, {postalCode} {city}
            </Confirmed>
          </address>
          {map && (
            <a className="map-link" href={map} target="_blank" rel="noopener noreferrer">
              {labels.showMap}
              <span className="visually-hidden"> {labels.mapNewTab}</span>
              <Icon name="arrow" />
            </a>
          )}
        </div>
      </li>
      {(company.officeHours || !isProduction) && (
        <li>
          <span className="ic">
            <Icon name="clock" />
          </span>
          <div>
            <small>{labels.officeHours}</small>
            <Confirmed value={company.officeHours} label="Bürozeiten">
              <dl>
                {company.officeHours?.map((o) => (
                  <div key={o.days} style={{ display: 'contents' }}>
                    <dt>{o.days}</dt>
                    <dd>{o.hours}</dd>
                  </div>
                ))}
              </dl>
            </Confirmed>
          </div>
        </li>
      )}
    </ul>
  )
}
