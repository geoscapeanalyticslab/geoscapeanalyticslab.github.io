export const origin = 'https://geoscapeanalyticslab.github.io'
const lab = 'GeoScape Analytics Lab (GSAL)'

// Directory URLs are served directly by GitHub Pages on a fresh visit.
export const pages = {
  '/': {
    title: lab + ' | Lahore, Pakistan',
    description: 'GeoScape Analytics Lab (GSAL) is an independent research lab in Lahore, Pakistan. We use GIS, remote sensing and GeoAI to study cities, agriculture and climate.',
  },
  '/research/': {
    title: 'Geospatial Research | ' + lab,
    description: 'Explore GSAL research on forests, floods, landslides, urban growth and water storage using satellite imagery, spatial analysis and deep learning.',
  },
  '/projects/': {
    title: 'Projects and Open Data | ' + lab,
    description: 'Find open geospatial datasets for Pakistan with GeoDROP and search GIS and remote sensing publications with GRIPS, two projects developed at GSAL.',
  },
  '/people/': {
    title: 'People | ' + lab,
    description: 'Meet Dr. Adeel Ahmad and the researchers, interns, volunteers and collaborators working on geospatial science at GSAL in Lahore.',
  },
  '/visualization/': {
    title: 'Maps and Visualizations | ' + lab,
    description: 'Explore GSAL maps and animations of temperature, water storage, volcanic eruptions and other patterns in satellite and geographic data.',
  },
  '/news/': {
    title: 'News and Achievements | ' + lab,
    description: 'Read news, research announcements and team achievements from GeoScape Analytics Lab in Lahore, Pakistan.',
  },
  '/contact/': {
    title: 'Contact | ' + lab,
    description: 'Contact GeoScape Analytics Lab in Lahore, Pakistan about research collaborations, student applications and general inquiries.',
  },
  '/volunteers/': {
    title: 'Volunteer Researchers | ' + lab,
    description: 'Meet the volunteer researchers who contribute to research and outreach at GeoScape Analytics Lab in Lahore.',
  },
  '/blogs/': {
    title: 'Blog | ' + lab,
    description: 'Research findings, tutorials and updates from the GSAL team are coming soon.',
    sitemap: false, // The blog currently contains only a coming-soon message.
  },
}

export function pageTags(pathname) {
  const path = pathname.replace(/\/*$/, '/')
  const page = pages[path]
  if (!page) return null
  const { title, description } = page
  const url = origin + path
  return {
    title, url,
    meta: {
      description,
      'og:title': title,
      'og:description': description,
      'og:url': url,
      'twitter:title': title,
      'twitter:description': description,
    },
  }
}
