import type { IconName } from '@/content/site'

/**
 * Kontakt – copy from the brief, section 08 ("Kontakt und Formulare").
 * Rules: no invented data or office hours; no 24/7 promise without a confirmed on-call service;
 * map only as an external link; no medical documents through the public form.
 */
export const kontakt = {
  meta: {
    title: 'Kontakt & Versorgungsanfrage | DELISON Berlin',
    description:
      'Kontakt zu DELISON Pflegedienst in Berlin: Versorgung anfragen, Fragen zu Leistungen stellen oder beruflich einsteigen. Wir besprechen die nächsten Schritte persönlich.',
  },
  hero: {
    eyebrow: 'Kontakt',
    title: 'Wir sind für Sie da',
    text: 'Sie haben Fragen zu unseren Leistungen, möchten eine Versorgung anfragen oder sich beruflich bei DELISON einbringen? Nehmen Sie gerne Kontakt mit uns auf. Wir besprechen die nächsten Schritte persönlich mit Ihnen.',
  },
  quick: {
    title: 'Direkt erreichen',
  },
  routes: {
    eyebrow: 'Ihr Anliegen',
    title: 'Wie können wir Ihnen helfen?',
    items: [
      {
        icon: 'heart',
        title: 'Versorgung anfragen',
        text: 'Für Betroffene und Angehörige: Wir klären gemeinsam Ihren Bedarf und die nächsten Schritte.',
        href: '#anfrage',
        cta: 'Zum Anfrageformular',
      },
      {
        icon: 'steth',
        title: 'Kliniken & Kooperationspartner',
        text: 'Für Kliniken, Sozialdienste und Entlassmanagement: Überleitung in die häusliche Versorgung abstimmen.',
        href: '/kooperationspartner/',
        cta: 'Zur Partnerseite',
      },
      {
        icon: 'users',
        title: 'Bewerbung',
        text: 'Für Pflegefachkräfte und Pflegehilfskräfte: Lernen Sie DELISON kennen und bewerben Sie sich kurz und unkompliziert.',
        href: '/karriere/',
        cta: 'Zur Karriereseite',
      },
    ] satisfies { icon: IconName; title: string; text: string; href: string; cta: string }[],
  },
  form: {
    eyebrow: 'Versorgungsanfrage',
    title: 'Schreiben Sie uns',
    text: 'Füllen Sie das kurze Formular aus – wir melden uns persönlich bei Ihnen. Für eine erste Anfrage genügen wenige Angaben.',
    detailsTitle: 'Kontaktdaten',
  },
}
