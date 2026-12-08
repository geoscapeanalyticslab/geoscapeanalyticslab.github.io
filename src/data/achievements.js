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

export const achievements = [
  {
    id: 3,
    date: '2026-11-25',
    title: '3rd Degree Diploma',
    org: 'AGROINNOVATIONS 2026 — IT Projects',
    people: 'Hafiz Muhammad Bilal Tipu, Muhammad Mehdi',
    image: '/images/team/diploma_bilal_mehdi.jpeg',
    linkedin: 'https://www.linkedin.com/feed/update/urn:li:activity:7531247230448529408',
  },
  {
    id: 2,
    date: '2026-11-22',
    title: '2nd Degree Diploma',
    org: 'AGROINNOVATIONS 2026 — Agricultural Projects',
    people: 'Nimra Sarwar, Iqra Komal',
    image: '/images/team/diploma_nimra_iqra.jpeg',
    linkedin: 'https://www.linkedin.com/feed/update/urn:li:activity:7530201800692621312',
  },
  {
    id: 1,
    date: '2026-10-07',
    title: 'Earth Engine Partner Tier',
    org: 'Google Earth Engine',
    people: 'GeoScape Analytics Lab',
    image: '/Google%20earth%20engine.png',
    linkedin:
      'https://www.linkedin.com/posts/adeel-ahmad-gis_googleearthengine-earthobservation-geoai-activity-7513628234799054848-C3RL?utm_source=share&utm_medium=member_desktop&rcm=ACoAAAb98j8Bj3VL7OBOVrxJu-7S3vev3kITknI',
  },
]
