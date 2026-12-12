# Autorijschool Valberg: website (Next.js App Router)

Premium, volledig statische website voor Autorijschool Valberg in Valkenburg.

Gebouwd met Next.js 16.5.0 (App Router), TypeScript en Tailwind CSS. Klaar voor Vercel.

## Techniek

- **Next.js 16.5.0** met `output: 'export'`: 100% statisch en snel (First Load JS circa 103 kB).
- **Mobile-first** en responsive, met WebP-afbeeldingen en srcset (geoptimaliseerd voor LCP, CLS en FID).
- **SEO**: unieke title en meta description per pagina, canonicals, Open Graph, sitemap.xml, robots.txt en JSON-LD (DrivingSchool, FAQPage, BreadcrumbList, AggregateRating).
- **Tracking**: Google Analytics 4 (`G-2BG0TLR3X7`), Google Tag Manager (`GTM-NRNCDCQL`) en Google Search Console-verificatie (meta-tag in `src/app/layout.tsx`).
- **Reviews**: Elfsight Google Reviews-widget (`src/components/ElfsightReviews.tsx`).
- **Formulieren**: Formspree (`src/components/ContactForm.tsx`).
- **Redirects** van oude WordPress-URL's: zie `vercel.json`.

## Deployen op Vercel

1. Push deze map naar een (private) Git-repository (GitHub/GitLab/Bitbucket).
2. Importeer de repository in Vercel. Het framework wordt automatisch herkend als Next.js.
3. Koppel het domein `autorijschoolvalberg.nl` in Vercel en pas bij Cloud86 de DNS aan (A-record naar `76.76.21.21` of CNAME naar `cname.vercel-dns.com`, zie de Vercel-documentatie).
4. Vercel activeert automatisch HTTPS. De Search Console-verificatie staat al in de code.

Lokaal testen:

```bash
npm install
npm run dev      # ontwikkelserver op http://localhost:3000
npm run build    # statische export naar ./out
```

## Content aanpassen

Alle content staat centraal in `src/lib/`:

| Bestand | Inhoud |
|---|---|
| `src/lib/site.ts` | Bedrijfsgegevens, telefoon, e-mail, tracking-ID's en links |
| `src/lib/content.ts` | Lespakketten en tarieven, FAQ's, geslaagdenfoto's, diensten en regio's |

### Nieuwe geslaagdenfoto toevoegen

1. Optimaliseer de foto naar WebP op twee breedtes, bijvoorbeeld `geslaagd-11-800.webp` en `geslaagd-11-480.webp`, en plaats ze in `public/images/`.
2. Voeg in `src/lib/content.ts` bij de array `geslaagden` een regel toe:

```ts
{ src: '/images/geslaagd-11', alt: 'Omschrijving van de foto voor Google en screenreaders', caption: 'Kort bijschrift' },
```

3. Bouw opnieuw met `npm run build` of push naar Git. Vercel publiceert de wijzigingen automatisch.

### Tarieven of FAQ wijzigen

Pas de arrays `packages` respectievelijk `faqs` aan in `src/lib/content.ts`. De homepage, tarievenpagina, FAQ-pagina en de FAQ structured data worden automatisch bijgewerkt.
