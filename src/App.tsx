import { Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import JobDetail from "./pages/JobDetail";
import Profile from "./pages/Profile";
import MissionPulsePage from "./pages/MissionPulsePage";
import AboutPage from "./pages/AboutPage";
import PrivacyPage from "./pages/PrivacyPage";
import TermsPage from "./pages/TermsPage";
import DisclaimerPage from "./pages/DisclaimerPage";
import ContactPage from "./pages/ContactPage";
import EditorialPolicyPage from "./pages/EditorialPolicyPage";
import SitemapPage from "./pages/SitemapPage";
import VacanciesPage from "./pages/VacanciesPage";
import ResultsPage from "./pages/ResultsPage";
import AdmitCardsPage from "./pages/AdmitCardsPage";
import BoardResultsPage from "./pages/BoardResultsPage";
import CookiePolicyPage from "./pages/CookiePolicyPage";
import WhyChooseUsPage from "./pages/WhyChooseUsPage";
import Admin from "./pages/Admin";
import ScrollToTop from "./components/ScrollToTop";


export default function App() {
  return (
    <HelmetProvider>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="job/:jobId" element={<JobDetail />} />
          <Route path="profile" element={<Profile />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="why-choose-us" element={<WhyChooseUsPage />} />
          <Route path="privacy" element={<PrivacyPage />} />
          <Route path="terms" element={<TermsPage />} />
          <Route path="cookie-policy" element={<CookiePolicyPage />} />
          <Route path="disclaimer" element={<DisclaimerPage />} />
          <Route path="editorial-policy" element={<EditorialPolicyPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="sitemap" element={<SitemapPage />} />
          <Route path="all-vacancies" element={<VacanciesPage />} />
          <Route path="all-results" element={<ResultsPage />} />
          <Route path="all-admit-cards" element={<AdmitCardsPage />} />
          <Route path="board-results" element={<BoardResultsPage />} />
          <Route path="admin" element={<Admin />} />
        </Route>

        <Route path="/mission-pulse" element={<MissionPulsePage />} />
      </Routes>
    </HelmetProvider>
  );
}
