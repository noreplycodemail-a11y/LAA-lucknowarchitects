import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import AdminLayout from '../Layout/AdminLayout'
import LoginPage from '../Pages/LoginPage'
import DashboardPage from '../Pages/DashboardPage'
import TeamPage from '../Pages/TeamPage'
import MembersPage from '../Pages/MembersPage'
import ApplicationsPage from '../Pages/ApplicationsPage'
import PartnersPage from '../Pages/PartnersPage'
import EventsPage from '../Pages/EventsPage'
import CompetitionsPage from '../Pages/CompetitionsPage'
import GalleryPage from '../Pages/GalleryPage'
import BlogsPage from '../Pages/BlogsPage'
import InquiriesPage from '../Pages/InquiriesPage'
import GrievancesPage from '../Pages/GrievancesPage'
import JobsPage from '../Pages/JobsPage'
import SettingsPage from '../Pages/SettingsPage'

const MainRoute = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<AdminLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/members" element={<MembersPage />} />
        <Route path="/applications" element={<ApplicationsPage />} />
        <Route path="/partners" element={<PartnersPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/competitions" element={<CompetitionsPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/blogs" element={<BlogsPage />} />
        <Route path="/inquiries" element={<InquiriesPage />} />
        <Route path="/grievances" element={<GrievancesPage />} />
        <Route path="/jobs" element={<JobsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  </BrowserRouter>
)

export default MainRoute
