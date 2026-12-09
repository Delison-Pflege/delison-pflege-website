'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useActionState, useEffect, useRef } from 'react'

import {
  submitApplication,
  type ApplicationField,
  type ApplicationState,
} from '@/app/actions/application'
import type { ApplicationArea } from '@/content/site'
import { type Locale, localePath } from '@/i18n/config'
import type { ApplicationFormTexts } from '@/i18n/form-texts'

import { Icon } from './Icon'

const initial: ApplicationState = { status: 'idle' }

type Props = { lang: Locale; texts: ApplicationFormTexts }

export function ApplicationForm({
  lang,
  texts: x,
  presetArea,
}: Props & { presetArea?: ApplicationArea }) {
  const [state, action, pending] = useActionState(submitApplication, initial)
  const alertRef = useRef<HTMLDivElement>(null)
  const successRef = useRef<HTMLDivElement>(null)

  // Move focus to the first problem or to the confirmation
  useEffect(() => {
    if (state.status === 'error') {
      const first = state.errors && (Object.keys(state.errors)[0] as ApplicationField | undefined)
      if (first) document.getElementById(`ap-${first}`)?.focus()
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
        <h3>{x.successTitle}</h3>
        <p>{x.success}</p>
      </div>
    )
  }

  const err = (f: ApplicationField) => state.errors?.[f]
  const v = (f: ApplicationField) => state.values?.[f] ?? ''
  const describedBy = (f: ApplicationField) => (err(f) ? `ap-${f}-error` : undefined)
  const errorText = (f: ApplicationField) =>
    err(f) ? (
      <p className="field-error" id={`ap-${f}-error`}>
        <Icon name="alert" />
        {err(f)}
      </p>
    ) : null
  const invalid = (f: ApplicationField) => (err(f) ? true : undefined)
  const req = (
    <span className="req" aria-hidden="true">
      *
    </span>
  )

  return (
    // Re-mount with returned values so <select> keeps the choice after React's form reset
    <form
      key={JSON.stringify(state.values ?? {}) + (presetArea ?? '')}
      className="form-card"
      action={action}
      noValidate
      aria-labelledby="ap-title"
    >
      <h3 id="ap-title">{x.title}</h3>
      <p>{x.required}</p>

      {state.status === 'error' && state.message && (
        <div className="form-alert" role="alert" ref={alertRef} tabIndex={-1}>
          <Icon name="alert" />
          <span>{state.message}</span>
        </div>
      )}

      {/* The server answers in the visitor's language */}
      <input type="hidden" name="lang" value={lang} />

      <div className="form-grid">
        <div className="field">
          <label htmlFor="ap-firstName">
            {x.firstName} {req}
          </label>
          <input
            id="ap-firstName"
            name="firstName"
            autoComplete="given-name"
            required
            maxLength={60}
            defaultValue={v('firstName')}
            aria-invalid={invalid('firstName')}
            aria-describedby={describedBy('firstName')}
          />
          {errorText('firstName')}
        </div>

        <div className="field">
          <label htmlFor="ap-lastName">
            {x.lastName} {req}
          </label>
          <input
            id="ap-lastName"
            name="lastName"
            autoComplete="family-name"
            required
            maxLength={60}
            defaultValue={v('lastName')}
            aria-invalid={invalid('lastName')}
            aria-describedby={describedBy('lastName')}
          />
          {errorText('lastName')}
        </div>

        <div className="field full">
          <label htmlFor="ap-contact">
            {x.contact} {req}
          </label>
          <input
            id="ap-contact"
            name="contact"
            autoComplete="email"
            required
            maxLength={120}
            defaultValue={v('contact')}
            aria-invalid={invalid('contact')}
            aria-describedby={describedBy('contact')}
          />
          {errorText('contact')}
        </div>

        <div className="field full">
          <label htmlFor="ap-area">
            {x.area} {req}
          </label>
          <select
            id="ap-area"
            name="area"
            required
            defaultValue={v('area') || presetArea || ''}
            aria-invalid={invalid('area')}
            aria-describedby={describedBy('area')}
          >
            <option value="">{x.choose}</option>
            {x.areas.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          {errorText('area')}
        </div>

        <div className="field">
          <label htmlFor="ap-qualification">
            {x.qualification} <span className="opt">{x.optional}</span>
          </label>
          <input
            id="ap-qualification"
            name="qualification"
            maxLength={120}
            placeholder={x.qualificationPlaceholder}
            defaultValue={v('qualification')}
          />
        </div>

        <div className="field">
          <label htmlFor="ap-startDate">
            {x.startDate} <span className="opt">{x.optional}</span>
          </label>
          <input
            id="ap-startDate"
            name="startDate"
            maxLength={40}
            placeholder={x.startDatePlaceholder}
            defaultValue={v('startDate')}
          />
        </div>
      </div>

      {/* Spam protection – invisible to people */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="ap-website">Website</label>
        <input id="ap-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <p className="notice">
        <Icon name="shield" />
        <span>
          {x.privacyNotice} {x.privacyLinkPrefix}{' '}
          <Link href={localePath(lang, '/datenschutz/')}>{x.privacyLink}</Link>.
        </span>
      </p>

      <div className="form-foot">
        <small>{x.noDocuments}</small>
        <button className="btn btn-primary" type="submit" disabled={pending}>
          {pending ? x.sending : x.submit}
          {!pending && <Icon name="arrow" />}
        </button>
      </div>
    </form>
  )
}

/** Reads ?bereich=… (set by the "Für dieses Profil bewerben" links) to preselect the area. */
export function ApplicationFormFromParams(props: Props) {
  const params = useSearchParams()
  const requested = params.get('bereich')
  const preset = props.texts.areas.find((o) => o.value === requested)?.value as
    ApplicationArea | undefined
  return <ApplicationForm {...props} presetArea={preset} />
}
