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
  title:   '2026 Wrapped',
  tagline: 'PLACEHOLDER — a one-line summary of the year.',
  intro:   'PLACEHOLDER — a short paragraph setting the scene: what the year ' +
           'was about, what changed, what you’re proud of.',

  // Last updated: shown under the hero so visitors know it's in progress.
  updated: 'December 2026',

  // Section order for this year. Remove a key to hide that section.
  // 'updates' and 'trips' are built in. Any other key is a *collection*
  // (see below): add a list with that name to this file and put the key
  // here. Keys must be simple lowercase words, e.g. 'films'.
  sections: ['updates', 'trips', 'games', 'books'],

  // Optional heading overrides, e.g. { trips: 'Places I went' }.
  // Defaults: 'Life updates', 'Trips', and each collection's heading.
  // headings: {},

  // ── Collection settings ───────────────────────────────────────────
  // 'games' and 'books' have built-in settings. A new collection works
  // with none at all, but usually wants at least a heading and noun.
  // Every setting is optional:
  //   heading        section heading (default: the key, capitalised)
  //   noun           ['film', 'films'], used in the count
  //   verb           count wording: '12 films ___' (default 'finished')
  //   otherLabel     heading for entries with no month (default 'Also')
  //   favoriteLabel  badge on the entry marked favorite
  //   cover          'portrait' (3:4) | 'book' (2:3) | 'square' (1:1)
  //   strip          false to hide the 12-month strip
  //   statuses       how to style status values:
  //                  { '100%': 'accent', 'dnf': 'struck', 'paused': 'muted' }
  //
  // Example for a new collection:
  // collections: {
  //   films: { heading: 'Films', noun: ['film', 'films'], verb: 'watched',
  //            favoriteLabel: 'Film of the year', otherLabel: 'Also watched' }
  // },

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
  // country:    a name, or a list for multi-country trips, e.g.
  //             ['France', 'Italy']. Only feeds the "N countries" count;
  //             each country is counted once across all trips (optional)
  // activities: short chips (optional)
  // photos:     3–6 recommended. src = full size, thumb = grid size
  //             (thumb defaults to src). alt is required; caption optional.
  trips: [
    {
      title: 'PLACEHOLDER: Spring getaway',
      place: 'City, Country',
      country: ['Japan', 'South Korea'],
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

  // ── Collections: video games ──────────────────────────────────────
  // Every collection takes the same entry fields, all optional but title:
  // title:    name
  // subtitle: secondary line: platform, author, director, artist…
  // month:    month you finished it (1–12). Entries are shown in this
  //           order through the year. Leave it out for things you didn't
  //           finish; they're listed under the collection's otherLabel.
  // status:   any short word: 'finished', '100%', 'played', 'dropped',
  //           'dnf'… Styling comes from the collection's `statuses`.
  // rating:   0–5 in steps of 0.5
  // note:     a sentence or two
  // cover:    image path (a plain title tile is used if missing)
  // favorite: true for your pick of the year (one per collection)
  games: [
    {
      title: 'PLACEHOLDER Game One',
      subtitle: 'PC',
      month: 1,
      status: 'finished',
      rating: 4,
      note: 'A short take: what worked, what didn’t.',
      cover: '/wrapped/2026/img/cover-1.svg'
    },
    {
      title: 'PLACEHOLDER Game Two',
      subtitle: 'Switch 2',
      month: 3,
      status: '100%',
      rating: 5,
      note: 'Why this one was the game of the year.',
      cover: '/wrapped/2026/img/cover-2.svg',
      favorite: true
    },
    {
      title: 'PLACEHOLDER Game Three',
      subtitle: 'PS5',
      month: 3,
      status: 'finished',
      rating: 3.5,
      note: 'Two games in one month stack in the same row.'
    },
    {
      title: 'PLACEHOLDER Game Four',
      subtitle: 'Xbox',
      month: 6,
      status: 'finished',
      rating: 4.5,
      cover: '/wrapped/2026/img/cover-3.svg'
    },
    {
      title: 'PLACEHOLDER Game Five',
      subtitle: 'Steam Deck',
      month: 9,
      status: 'finished',
      rating: 3,
      note: 'A note is optional — so is a cover.'
    },
    {
      title: 'PLACEHOLDER Game Six',
      subtitle: 'PC',
      month: 11,
      status: 'finished',
      rating: 4,
      cover: '/wrapped/2026/img/cover-4.svg'
    },
    {
      title: 'PLACEHOLDER Still Playing',
      subtitle: 'PC',
      status: 'played',
      note: 'No month: shows under “Also played”.'
    },
    {
      title: 'PLACEHOLDER Bounced Off',
      subtitle: 'Switch 2',
      status: 'dropped',
      rating: 2
    }
  ],

  // ── Collections: books ────────────────────────────────────────────
  books: [
    {
      title: 'PLACEHOLDER Book One',
      subtitle: 'Author Name',
      month: 2,
      status: 'finished',
      rating: 4,
      note: 'A sentence about the book.'
    },
    {
      title: 'PLACEHOLDER Book Two',
      subtitle: 'Author Name',
      month: 7,
      status: 'finished',
      rating: 5,
      favorite: true,
      note: 'Why it was the best thing you read this year.'
    },
    {
      title: 'PLACEHOLDER Book Three',
      subtitle: 'Author Name',
      month: 7,
      status: 'finished',
      rating: 3.5
    },
    {
      title: 'PLACEHOLDER Abandoned Book',
      subtitle: 'Author Name',
      status: 'dnf',
      note: 'Didn\u2019t finish: shows under \u201cAlso read\u201d.'
    }
  ],

  // ── Closing line ──────────────────────────────────────────────────
  outro: 'PLACEHOLDER — a sign-off. See you in 2027.'
};
