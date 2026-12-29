import { BrowserRouter, Route, Routes } from 'react-router-dom'
import MainLayout from '../Layout/MainLayout'
import HomePage from '../Pages/HomePage'
import AboutPage from '../Pages/AboutPage'
import TeamPage from '../Pages/TeamPage'
import EventsPage from '../Pages/EventsPage'
import GalleryPage from '../Pages/GalleryPage'
// import JoinPage from '../Pages/JoinPage'
// import ResourcesPage from '../Pages/ResourcesPage'
import BlogPage from '../Pages/BlogPage'
// import ContactPage from '../Pages/ContactPage'
import NotFoundPage from '../Pages/NotFoundPage'

const MainRoute = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/team/:slug" element={<TeamPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          {/* <Route path="/join" element={<JoinPage />} /> */}
          {/* <Route path="/resources" element={<ResourcesPage />} /> */}
          <Route path="/blog" element={<BlogPage />} />
          {/* <Route path="/contact" element={<ContactPage />} /> */}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default MainRoute
