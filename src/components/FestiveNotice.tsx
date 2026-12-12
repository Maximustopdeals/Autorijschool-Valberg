'use client';

import { useSyncExternalStore } from 'react';

const END_DATE = '2027-01-02';

function subscribe() {
  return () => {};
}

function getSnapshot() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Amsterdam',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());

  const getPart = (type: string) =>
    parts.find((part) => part.type === type)?.value ?? '';

  const today = `${getPart('year')}-${getPart('month')}-${getPart('day')}`;

  return today < END_DATE;
}

function getServerSnapshot() {
  return true;
}

export default function FestiveNotice() {
  const visible = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  if (!visible) {
    return null;
  }

  return (
    <section
      aria-label="Feestdagenwens"
      className="bg-brand/5 px-4 py-8 sm:py-10"
    >
      <div className="container-site">
        <div className="mx-auto max-w-4xl rounded-2xl border border-brand/15 bg-white px-6 py-7 text-center shadow-sm sm:px-10 sm:py-9">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">
            Een feestelijke groet
          </p>

          <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Fijne feestdagen en een gezond en gelukkig 2027!
          </h2>

          <p className="mx-auto mt-3 max-w-2xl leading-7 text-slate-600">
            Wij wensen iedereen fijne feestdagen, veel geluk en vooral een gezond nieuwjaar.
            Bedankt voor het vertrouwen in Autorijschool Valberg.
          </p>

          <p className="mt-5 text-sm font-semibold text-brand">
            Hartelijke groet,
            <span className="mt-1 block text-base">Roy</span>
          </p>
        </div>
      </div>
    </section>
  );
}
