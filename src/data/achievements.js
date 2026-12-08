// Achievements shown in the "Achievements" section of the News page.
//
// To add a new achievement, copy one block and change the fields.
//   id        unique number
//   date      'YYYY-MM-DD' (newest ones appear first)
//   title     what was won / awarded
//   org       who gave it, or where it happened
//   people    names of the GSAL members involved (optional)
//   excerpt   one or two lines of detail (optional)
//   image     file inside /public, e.g. '/images/team/pic.jpg' (optional)
//   linkedin  link to the LinkedIn post (optional)

export const achievements = [
  {
    id: 3,
    date: '2026-11-25',
    title: 'Diploma of the 3rd Degree — IT Projects',
    org: 'III International Online Competition "AGROINNOVATIONS", Turkmen Agricultural Institute',
    people: 'Hafiz Muhammad Bilal Tipu, Muhammad Mehdi',
    excerpt:
      'CottonAI maps cotton fields across Pakistan from satellite embeddings and tracks each field\'s season with live data from Google Earth Engine. Supervised by Dr. Adeel Ahmad.',
    image: '/images/team/diploma_bilal_mehdi.jpeg',
    linkedin: 'https://www.linkedin.com/feed/update/urn:li:activity:7531247230448529408',
  },
  {
    id: 2,
    date: '2026-11-22',
    title: 'Diploma of the 2nd Degree — Agricultural Projects',
    org: 'III International Online Competition "AGROINNOVATIONS", Turkmen Agricultural Institute',
    people: 'Nimra Sarwar, Iqra Komal',
    excerpt:
      'A project that downscales GRACE/GRACE-FO groundwater storage in time for agricultural water management in Pakistan\'s irrigated plains. Supervised by Dr. Adeel Ahmad.',
    image: '/images/team/diploma_nimra_iqra.jpeg',
    linkedin: 'https://www.linkedin.com/feed/update/urn:li:activity:7530201800692621312',
  },
  {
    id: 1,
    date: '2026-10-07',
    title: 'Partner Tier Access to Google Earth Engine',
    org: 'Google Earth Engine',
    people: 'GeoScape Analytics Lab',
    excerpt:
      'Partner Tier access opens up far more cloud computing capacity for large scale satellite analysis, widening the range of research the lab can take on.',
    image: '/Google%20earth%20engine.png',
    linkedin:
      'https://www.linkedin.com/posts/adeel-ahmad-gis_googleearthengine-earthobservation-geoai-activity-7513628234799054848-C3RL?utm_source=share&utm_medium=member_desktop&rcm=ACoAAAb98j8Bj3VL7OBOVrxJu-7S3vev3kITknI',
  },
]
