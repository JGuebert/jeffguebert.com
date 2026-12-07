/*
  2026 Wrapped — content
  ─────────────────────────────────────────────────────────────────────
  Edit this file to update the page; no build step. The renderer is
  /wrapped/wrapped.js. The palette and one-off styling for this year are
  in ./theme.css.

  Everything marked PLACEHOLDER is sample content; replace or delete it.
  Optional fields can be left out entirely.

  Months are numbers 1–12. Image paths are relative to the site root.
  Prepare photos with scripts/prep-photos.sh (resizes, strips GPS/EXIF).
*/

window.WRAPPED = {
  year: 2026,

  // ── Hero ──────────────────────────────────────────────────────────
  title:   'My year, wrapped',
  tagline: 'PLACEHOLDER — a one-line summary of the year.',
  intro:   'PLACEHOLDER — a short paragraph setting the scene: what the year ' +
           'was about, what changed, what you’re proud of.',

  // Last updated: shown under the hero so visitors know it's in progress.
  updated: 'December 2026',

  // Section order for this year. Remove a key to hide that section.
  // Available: 'updates', 'trips', 'games'
  sections: ['updates', 'trips', 'games'],

  // Optional per-section headings (defaults are used if omitted).
  headings: {
    updates: { title: 'The big moments',  kicker: 'Life updates' },
    trips:   { title: 'Places I went',    kicker: 'Trips' },
    games:   { title: 'What I played',    kicker: 'Video games' }
  },

  // ── Life updates (highlight cards) ────────────────────────────────
  // icon:  any emoji or short text (optional)
  // month: 1–12 (optional)
  // photo: { src, alt } (optional)
  // link:  { href, label } (optional)
  // size:  'wide' to make a card span two columns (optional)
  updates: [
    {
      icon: '🎉',
      title: 'PLACEHOLDER: A big milestone',
      month: 2,
      note: 'One or two sentences about what happened and why it mattered.',
      size: 'wide'
    },
    {
      icon: '🏡',
      title: 'PLACEHOLDER: Something at home',
      month: 5,
      note: 'A move, a renovation, a new routine — whatever was notable.'
    },
    {
      icon: '💼',
      title: 'PLACEHOLDER: A work highlight',
      month: 8,
      note: 'A launch, a new role, a project you’re proud of.',
      link: { href: '/resume/', label: 'Résumé' }
    },
    {
      icon: '🏃',
      title: 'PLACEHOLDER: A personal goal',
      month: 10,
      note: 'Something you set out to do and did.'
    }
  ],

  // ── Trips ─────────────────────────────────────────────────────────
  // dates:      free text shown as-is, e.g. 'Mar 12–19'
  // country:    used for the "N countries" count (optional)
  // activities: short chips (optional)
  // photos:     3–6 recommended. src = full size, thumb = grid size
  //             (thumb defaults to src). alt is required; caption optional.
  trips: [
    {
      title: 'PLACEHOLDER: Spring getaway',
      place: 'City, Country',
      country: 'Japan',
      dates: 'Apr 3–12',
      summary: 'A few sentences about the trip: who you went with, the vibe, ' +
               'the one thing you’ll remember.',
      activities: ['Food tour', 'Temples', 'Day hike', 'Onsen'],
      photos: [
        { src: '/wrapped/2026/img/placeholder-1.svg', alt: 'Placeholder photo', caption: 'Caption for the first photo' },
        { src: '/wrapped/2026/img/placeholder-2.svg', alt: 'Placeholder photo', caption: 'Caption for the second photo' },
        { src: '/wrapped/2026/img/placeholder-3.svg', alt: 'Placeholder photo' },
        { src: '/wrapped/2026/img/placeholder-4.svg', alt: 'Placeholder photo' }
      ]
    },
    {
      title: 'PLACEHOLDER: Summer road trip',
      place: 'Region, USA',
      country: 'USA',
      dates: 'Jul 18–25',
      summary: 'Notes about the route, the stops, and what you did along the way.',
      activities: ['Camping', 'National park', 'Kayaking'],
      photos: [
        { src: '/wrapped/2026/img/placeholder-5.svg', alt: 'Placeholder photo', caption: 'Caption for this photo' },
        { src: '/wrapped/2026/img/placeholder-6.svg', alt: 'Placeholder photo' },
        { src: '/wrapped/2026/img/placeholder-1.svg', alt: 'Placeholder photo' }
      ]
    },
    {
      title: 'PLACEHOLDER: Weekend away',
      place: 'City, State',
      country: 'USA',
      dates: 'Oct 9–11',
      summary: 'A shorter trip. Photos are optional; notes alone work too.',
      activities: ['Concert', 'Brewery']
    }
  ],

  // ── Video games ───────────────────────────────────────────────────
  // month:    month you completed it (1–12). Games are shown in this
  //           order through the year. Leave out for games you played
  //           but didn't finish; they're listed under "Also played".
  // status:   'finished' | '100%' | 'played' | 'dropped'
  // rating:   0–5 in steps of 0.5 (optional)
  // take:     a sentence or two (optional)
  // cover:    box art path (optional; a styled title tile is used if missing)
  // favorite: true to mark your game of the year (optional, one per year)
  games: [
    {
      title: 'PLACEHOLDER Game One',
      platform: 'PC',
      month: 1,
      status: 'finished',
      rating: 4,
      take: 'A short take: what worked, what didn’t.',
      cover: '/wrapped/2026/img/cover-1.svg'
    },
    {
      title: 'PLACEHOLDER Game Two',
      platform: 'Switch 2',
      month: 3,
      status: '100%',
      rating: 5,
      take: 'Why this one was the game of the year.',
      cover: '/wrapped/2026/img/cover-2.svg',
      favorite: true
    },
    {
      title: 'PLACEHOLDER Game Three',
      platform: 'PS5',
      month: 3,
      status: 'finished',
      rating: 3.5,
      take: 'Two games in one month stack in the same row.'
    },
    {
      title: 'PLACEHOLDER Game Four',
      platform: 'Xbox',
      month: 6,
      status: 'finished',
      rating: 4.5,
      cover: '/wrapped/2026/img/cover-3.svg'
    },
    {
      title: 'PLACEHOLDER Game Five',
      platform: 'Steam Deck',
      month: 9,
      status: 'finished',
      rating: 3,
      take: 'A take is optional — so is a cover.'
    },
    {
      title: 'PLACEHOLDER Game Six',
      platform: 'PC',
      month: 11,
      status: 'finished',
      rating: 4,
      cover: '/wrapped/2026/img/cover-4.svg'
    },
    {
      title: 'PLACEHOLDER Still Playing',
      platform: 'PC',
      status: 'played',
      take: 'No month: shows under “Also played”.'
    },
    {
      title: 'PLACEHOLDER Bounced Off',
      platform: 'Switch 2',
      status: 'dropped',
      rating: 2
    }
  ],

  // ── Closing line ──────────────────────────────────────────────────
  outro: 'PLACEHOLDER — a sign-off. See you in 2027.'
};
