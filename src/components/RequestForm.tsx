'use client'

import Link from 'next/link'
import { useActionState, useEffect, useRef } from 'react'

import { submitCareRequest, type CareRequestState, type Field } from '@/app/actions/care-request'
import type { ServiceValue } from '@/content/site'
import { type Locale, localePath } from '@/i18n/config'
import type { RequestFormTexts } from '@/i18n/form-texts'

import { Icon } from './Icon'

const initial: CareRequestState = { status: 'idle' }

export function RequestForm({
  lang,
  texts: x,
  headingLevel = 'h3',
  title,
  defaultService,
  defaultRequester = 'privat',
}: {
  lang: Locale
  texts: RequestFormTexts
  headingLevel?: 'h2' | 'h3'
  title?: string
  /** Pre-selects the service, e.g. on a service page */
  defaultService?: ServiceValue
  /** Pre-selects who is asking, e.g. "partner" on the clinics page */
  defaultRequester?: 'privat' | 'partner'
}) {
  const [state, action, pending] = useActionState(submitCareRequest, initial)
  const alertRef = useRef<HTMLDivElement>(null)
  const successRef = useRef<HTMLDivElement>(null)
  const Heading = headingLevel

  // Move focus to the result so screen-reader and keyboard users notice it
  useEffect(() => {
    if (state.status === 'error') {
      const firstInvalid = state.errors && (Object.keys(state.errors)[0] as Field | undefined)
      if (firstInvalid) document.getElementById(`cr-${firstInvalid}`)?.focus()
      else alertRef.current?.focus()
    }
    if (state.status === 'success') successRef.current?.focus()
  }, [state])

  if (state.status === 'success') {
    return (
      <div className="form-card form-success" ref={successRef} tabIndex={-1} role="status">
        <div className="check">
          <Icon name="check" />
        </div>
        <Heading>{x.successTitle}</Heading>
        <p>{x.success}</p>
      </div>
    )
  }

  const err = (f: Field) => state.errors?.[f]
  const v = (f: Field) => state.values?.[f] ?? ''
  const describedBy = (f: Field) => (err(f) ? `cr-${f}-error` : undefined)
  const errorText = (f: Field) =>
    err(f) ? (
      <p className="field-error" id={`cr-${f}-error`}>
        <Icon name="alert" />
        {err(f)}
      </p>
    ) : null
  const req = (
    <span className="req" aria-hidden="true">
      *
    </span>
  )

  return (
    // Re-mount with the returned values: React resets forms after an action, and <select>
    // would otherwise fall back to its first default instead of the visitor's choice.
    <form
      key={JSON.stringify(state.values ?? {})}
      className="form-card"
      action={action}
      noValidate
      aria-labelledby="cr-title"
    >
      <Heading id="cr-title">{title ?? x.title}</Heading>
      <p>{x.intro}</p>

      {state.status === 'error' && state.message && (
        <div className="form-alert" role="alert" ref={alertRef} tabIndex={-1}>
          <Icon name="alert" />
          <span>{state.message}</span>
        </div>
      )}

      {/* The server answers in the visitor's language */}
      <input type="hidden" name="lang" value={lang} />

      <div className="form-grid">
        <fieldset className="field full" aria-describedby={describedBy('requester')}>
          <legend>
            {x.requesterLegend} {req}
          </legend>
          <div className="segmented">
            <label>
              <input
                id="cr-requester"
                type="radio"
                name="requester"
                value="privat"
                defaultChecked={(v('requester') || defaultRequester) !== 'partner'}
                required
              />
              {x.requesterPrivate}
            </label>
            <label>
              <input
                type="radio"
                name="requester"
                value="partner"
                defaultChecked={(v('requester') || defaultRequester) === 'partner'}
              />
              {x.requesterPartner}
            </label>
          </div>
          {errorText('requester')}
        </fieldset>

        <div className="field">
          <label htmlFor="cr-name">
            {x.name} {req}
          </label>
          <input
            id="cr-name"
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            defaultValue={v('name')}
            aria-invalid={err('name') ? true : undefined}
            aria-describedby={describedBy('name')}
          />
          {errorText('name')}
        </div>

        <div className="field">
          <label htmlFor="cr-contact">
            {x.contact} {req}
          </label>
          <input
            id="cr-contact"
            name="contact"
            autoComplete="tel"
            required
            maxLength={120}
            defaultValue={v('contact')}
            aria-invalid={err('contact') ? true : undefined}
            aria-describedby={describedBy('contact')}
          />
          {errorText('contact')}
        </div>

        <div className="field full">
          <label htmlFor="cr-service">
            {x.service} {req}
          </label>
          <select
            id="cr-service"
            name="service"
            required
            defaultValue={v('service') || defaultService || ''}
            aria-invalid={err('service') ? true : undefined}
            aria-describedby={describedBy('service')}
          >
            <option value="">{x.choose}</option>
            {x.services.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          {errorText('service')}
        </div>

        <div className="field">
          <label htmlFor="cr-postalCode">
            {x.postalCode} <span className="opt">{x.optional}</span>
          </label>
          <input
            id="cr-postalCode"
            name="postalCode"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={5}
            defaultValue={v('postalCode')}
            aria-invalid={err('postalCode') ? true : undefined}
            aria-describedby={describedBy('postalCode')}
          />
          {errorText('postalCode')}
        </div>

        <div className="field">
          <label htmlFor="cr-callbackTime">
            {x.callbackTime} <span className="opt">{x.optional}</span>
          </label>
          <input
            id="cr-callbackTime"
            name="callbackTime"
            maxLength={60}
            placeholder={x.callbackPlaceholder}
            defaultValue={v('callbackTime')}
          />
        </div>
      </div>

      {/* Spam protection – invisible to people, attractive to bots */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="cr-website">Website</label>
        <input id="cr-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <p className="notice">
        <Icon name="shield" />
        <span>
          {x.privacyNotice} {x.privacyLinkPrefix}{' '}
          <Link href={localePath(lang, '/datenschutz/')}>{x.privacyLink}</Link>.
        </span>
      </p>

      <div className="form-foot">
        <small>
          {x.required} {x.noCommitment}
        </small>
        <button className="btn btn-primary" type="submit" disabled={pending}>
          {pending ? x.sending : x.submit}
          {!pending && <Icon name="arrow" />}
        </button>
      </div>
    </form>
  )
}
