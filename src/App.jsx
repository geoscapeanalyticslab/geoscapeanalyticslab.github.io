import { useEffect } from 'react'
import { pageTags } from './metadata'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Research from './pages/Research'
import Projects from './pages/Projects'
import People from './pages/People'
import Blogs from './pages/Blogs'
import Visualization from './pages/Visualization'
import News from './pages/News'
import Contact from './pages/Contact'
import ScrollToTop from './ScrollToTop'
import Volunteers from './pages/Volunteers'

export default function App() {
  const { pathname } = useLocation()

  // Keep the head in sync when React Router changes pages without a reload.
  useEffect(() => {
    const tags = pageTags(pathname)
    if (!tags) return
    document.title = tags.title
    const canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) canonical.href = tags.url
    for (const [key, value] of Object.entries(tags.meta)) {
      const tag = document.querySelector(`meta[name="${key}"], meta[property="${key}"]`)
      if (tag) tag.content = value
    }
  }, [pathname])

  return (
    <>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Navbar key={pathname} />
        <main className="flex-1">
          <Routes>
            <Route path="/"              element={<Home />}          />
            <Route path="/research"      element={<Research />}      />
            <Route path="/projects" element={<Projects />} />
            <Route path="/people"        element={<People />}        />
            <Route path="/blogs"         element={<Blogs />}         />
            <Route path="/visualization" element={<Visualization />} />
            <Route path="/news" element={<News />} />
            <Route path="/contact"       element={<Contact />}       />
            <Route path="/volunteers" element={<Volunteers />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </>
  )
}