import { Routes, Route } from 'react-router-dom'
import AnalyticsTracker from './components/AnalyticsTracker'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Articles from './pages/Articles'
import ArticleDetail from './pages/ArticleDetail'
import Contact from './pages/Contact'
import { LanguageProvider } from './i18n'
import { pagePaths } from './lib/site'

function LocalizedSite({ lang }) {
  return (
    <LanguageProvider lang={lang}>
      <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen flex flex-col bg-slate-50">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route index element={<Home />} />
            <Route path={pagePaths.about.slice(1)} element={<About />} />
            <Route path={pagePaths.articles.slice(1)} element={<Articles />} />
            <Route path={pagePaths.videos.slice(1)} element={<Articles videoOnly />} />
            <Route path={`${pagePaths.articles.slice(1)}/:slug`} element={<ArticleDetail />} />
            <Route path={pagePaths.contact.slice(1)} element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  )
}

function App() {
  return (
    <>
      <AnalyticsTracker />
      <Routes>
        <Route path="/ar/*" element={<LocalizedSite lang="ar" />} />
        <Route path="/*" element={<LocalizedSite lang="en" />} />
      </Routes>
    </>
  )
}

export default App
