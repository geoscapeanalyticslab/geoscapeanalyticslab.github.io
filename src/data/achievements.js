// Achievements shown in the "Achievements" section of the News page.
//
// Keep the text short — the cards are small and read best with a few words.
//   id        unique number
//   date      'YYYY-MM-DD' (newest ones appear first)
//   title     short name of the award, 2-5 words
//   org       who gave it, one short line
//   people    names of the GSAL members involved (optional)
//   image     file inside /public, e.g. '/images/team/pic.jpg' (optional)
//   linkedin  link to the LinkedIn post (optional)
//   headline  newspaper-style headline, a few words (optional, falls back to title)
//   caption   one short sentence under the picture (optional)
//   kicker    short label above the headline (optional, falls back to title)

export const achievements = [
  {
    id: 4,
    date: '2026-12-27',
    title: 'Nimra Sarwar — Certificate of Participation',
    kicker: 'Mountain Day Competition 2026',
    headline: 'The Silent Retreat: Documenting the Changing Ice of Nalter, Gilgit',
    caption: 'Nimra Sarwar received a certificate of participation from Save the Third Pole for her film on snow and ice in the Nalter Valley.',
    org: 'Save the Third Pole',
    people: 'Nimra Sarwar',
    image: '/images/team/mountain-day-2026-nimra-sarwar.webp',
    linkedin: 'https://lnkd.in/p/ddAErHdg',
  },
  {
    id: 5,
    date: '2026-12-27',
    title: 'Muhammad Mehdi — Certificate of Participation',
    kicker: 'Mountain Day Competition 2026',
    headline: 'The River Doesn’t Know Yet',
    caption: 'Muhammad Mehdi received a certificate of participation from Save the Third Pole for his film on declining water storage in the Upper Indus Basin.',
    org: 'Save the Third Pole',
    people: 'Muhammad Mehdi',
    image: '/images/team/mountain-day-2026-muhammad-mehdi.webp',
    linkedin: 'https://lnkd.in/p/ddAErHdg',
  },
  {
    id: 3,
    date: '2026-11-25',
    title: '3rd Degree Diploma',
    headline: 'GSAL Takes Third in IT Projects',
    caption: 'Hafiz Muhammad Bilal Tipu and Muhammad Mehdi win a 3rd Degree Diploma at AGROINNOVATIONS 2026.',
    org: 'AGROINNOVATIONS 2026 — IT Projects',
    people: 'Hafiz Muhammad Bilal Tipu, Muhammad Mehdi',
    image: '/images/team/diploma_bilal_mehdi.jpeg',
    linkedin: 'https://www.linkedin.com/feed/update/urn:li:activity:7531247230448529408',
  },
  {
    id: 2,
    date: '2026-11-22',
    title: '2nd Degree Diploma',
    headline: 'Second Place for Agri Innovation',
    caption: 'Nimra Sarwar and Iqra Komal earn a 2nd Degree Diploma at AGROINNOVATIONS 2026.',
    org: 'AGROINNOVATIONS 2026 — Agricultural Projects',
    people: 'Nimra Sarwar, Iqra Komal',
    image: '/images/team/diploma_nimra_iqra.jpeg',
    linkedin: 'https://www.linkedin.com/feed/update/urn:li:activity:7530201800692621312',
  },
  {
    id: 1,
    date: '2026-10-07',
    title: 'Earth Engine Partner Tier',
    kicker: 'Partner Tier',
    headline: 'Google Grants GSAL Partner Tier',
    caption: 'The lab joins the Google Earth Engine Partner Tier.',
    org: 'Google Earth Engine',
    people: 'GeoScape Analytics Lab',
    image: '/Google%20earth%20engine.png',
    linkedin:
      'https://www.linkedin.com/posts/adeel-ahmad-gis_googleearthengine-earthobservation-geoai-activity-7513628234799054848-C3RL?utm_source=share&utm_medium=member_desktop&rcm=ACoAAAb98j8Bj3VL7OBOVrxJu-7S3vev3kITknI',
  },
]
