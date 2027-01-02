import { BrowserRouter, Route, Routes } from 'react-router-dom'
import MainLayout from '../Layout/MainLayout'
import HomePage from '../Pages/HomePage'
import AboutPage from '../Pages/AboutPage'
import TeamPage from '../Pages/TeamPage'
import EventsPage from '../Pages/EventsPage'
import EventDetailPage from '../Pages/EventDetailPage'
import CompetitionsPage from '../Pages/CompetitionsPage'
import GalleryPage from '../Pages/GalleryPage'
import JoinPage from '../Pages/JoinPage'
import MembersListPage from '../Pages/MembersListPage'
import CorporateClubPage from '../Pages/CorporateClubPage'
import JoinCorporateClubPage from '../Pages/JoinCorporateClubPage'
import MitraPage from '../Pages/MitraPage'
import JoinMitraPage from '../Pages/JoinMitraPage'
import ResourcesPage from '../Pages/ResourcesPage'
import BlogPage from '../Pages/BlogPage'
import BlogDetailPage from '../Pages/BlogDetailPage'
import ContactPage from '../Pages/ContactPage'
import GrievancesPage from '../Pages/GrievancesPage'
import FindJobPage from '../Pages/FindJobPage'
import OfferJobPage from '../Pages/OfferJobPage'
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
          <Route path="/events/:slug" element={<EventDetailPage />} />
          <Route path="/competitions" element={<CompetitionsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/join" element={<JoinPage />} />
          <Route path="/join/architect-membership" element={<JoinPage />} />
          <Route path="/join/members-list" element={<MembersListPage />} />
          <Route path="/join/corporate-club" element={<CorporateClubPage />} />
          <Route path="/join/corporate-club/apply" element={<JoinCorporateClubPage />} />
          <Route path="/join/mitra" element={<MitraPage />} />
          <Route path="/join/mitra/apply" element={<JoinMitraPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/contact/grievances" element={<GrievancesPage />} />
          <Route path="/contact/find-job" element={<FindJobPage />} />
          <Route path="/contact/offer-job" element={<OfferJobPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default MainRoute
