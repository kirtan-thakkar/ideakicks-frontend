import { lazy, Suspense, ReactNode, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation, Navigate, Link } from "react-router";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";
import { GlobalCTA } from "../components/common/GlobalCTA";
import { Home } from "../pages/Home";

// Code-split all other pages to slash initial bundle size and JavaScript execution time
const Explore = lazy(() => import("../pages/Explore").then(m => ({ default: m.Explore })));
const Login = lazy(() => import("../pages/Login").then(m => ({ default: m.Login })));
const Signup = lazy(() => import("../pages/Signup").then(m => ({ default: m.Signup })));
const Dashboard = lazy(() => import("../pages/Dashboard").then(m => ({ default: m.Dashboard })));
const Campaign = lazy(() => import("../pages/Campaign").then(m => ({ default: m.Campaign })));
const CampaignUpdates = lazy(() => import("../pages/CampaignUpdates").then(m => ({ default: m.CampaignUpdates })));
const BackCampaign = lazy(() => import("../pages/BackCampaign").then(m => ({ default: m.BackCampaign })));
const StartProject = lazy(() => import("../pages/StartProject").then(m => ({ default: m.StartProject })));
const AboutUs = lazy(() => import("../pages/AboutUs").then(m => ({ default: m.AboutUs })));
const BackerLanding = lazy(() => import("../pages/BackerLanding").then(m => ({ default: m.BackerLanding })));
const VendorLanding = lazy(() => import("../pages/VendorLanding").then(m => ({ default: m.VendorLanding })));
const HowItWorks = lazy(() => import("../pages/HowItWorks").then(m => ({ default: m.HowItWorks })));
const Pricing = lazy(() => import("../pages/Pricing").then(m => ({ default: m.Pricing })));
const SuccessStories = lazy(() => import("../pages/SuccessStories").then(m => ({ default: m.SuccessStories })));
const Contact = lazy(() => import("../pages/Contact").then(m => ({ default: m.Contact })));
const ForgotPassword = lazy(() => import("../pages/ForgotPassword").then(m => ({ default: m.ForgotPassword })));
const Onboarding = lazy(() => import("../pages/Onboarding").then(m => ({ default: m.Onboarding })));
const Legal = lazy(() => import("../pages/Legal").then(m => ({ default: m.Legal })));
const ProjectWizard = lazy(() => import("../pages/ProjectWizard").then(m => ({ default: m.ProjectWizard })));
const CreatorStudio = lazy(() => import("../pages/CreatorStudio").then(m => ({ default: m.CreatorStudio })));
const Waitlist = lazy(() => import("../pages/Waitlist").then(m => ({ default: m.Waitlist })));

import { Toaster } from "sonner";
import { ScrollToTop } from "../components/common/ScrollToTop";
import { CharacterCursor } from "../components/common/CharacterCursor";

const NO_FOOTER = ["/login", "/signup", "/forgot-password", "/onboarding", "/start/application"];
const NO_HEADER: string[] = ["/creator-studio", "/onboarding"];
const NO_CTA = ["/login", "/signup", "/forgot-password", "/onboarding", "/start/application", "/creator-studio", "/dashboard", "/campaign", "/waitlist"];

function PageFallback() {
  return <div className="min-h-screen bg-white" />;
}

function ProtectedRoute({ children }: { children: ReactNode }) {
  if (!sessionStorage.getItem("ideakicks_auth")) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 py-24 text-center bg-white">
      <p className="text-sm font-semibold uppercase tracking-widest text-[#082D4D]/60 mb-3">404</p>
      <h1 className="text-4xl sm:text-5xl font-semibold text-[#082D4D] mb-4">Page not found</h1>
      <p className="text-base text-[#082D4D]/70 max-w-md mb-8">
        The page you are looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        to="/"
        className="inline-flex items-center justify-center rounded-full bg-[#082D4D] px-6 py-3 text-sm font-medium text-white hover:bg-[#082D4D]/90 transition-colors"
      >
        Back to home
      </Link>
    </div>
  );
}

function AppLayout() {
  const { pathname } = useLocation();
  useEffect(() => {
    const prefetch = () => {
      void import("../pages/Explore");
      void import("../pages/Campaign");
      void import("../pages/StartProject");
      void import("../pages/AboutUs");
      void import("../pages/HowItWorks");
      void import("../pages/Pricing");
      void import("../pages/Waitlist");
      void import("../pages/Login");
    };
    const id = window.setTimeout(prefetch, 800);
    return () => window.clearTimeout(id);
  }, []);
  const hideFooter = NO_FOOTER.includes(pathname) || pathname.endsWith("/back") || NO_HEADER.some(path => pathname.startsWith(path));
  const hideHeader = NO_HEADER.some(path => pathname.startsWith(path)) || pathname.endsWith("/back");
  const hideCTA = NO_CTA.some(path => pathname.startsWith(path));
  
  return (
    <>
      <ScrollToTop />
      <CharacterCursor />
      <Toaster position="bottom-right" richColors />
      {!hideHeader && <Header />}
      <main id="main-content" tabIndex={-1} className="outline-none">
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/onboarding" element={<ProtectedRoute><Onboarding /></ProtectedRoute>} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/creator-studio/:id" element={<CreatorStudio />} />
            <Route path="/campaign/:id" element={<Campaign />} />
            <Route path="/campaign/:id/updates" element={<CampaignUpdates />} />
            <Route path="/campaign/:id/back" element={<BackCampaign />} />
            <Route path="/start" element={<StartProject />} />
            <Route path="/start/application" element={<ProjectWizard />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/creators" element={<Navigate to="/start" replace />} />
            <Route path="/backers" element={<BackerLanding />} />
            <Route path="/vendors" element={<VendorLanding />} />
            <Route path="/partners" element={<VendorLanding />} />
            <Route path="/mentors" element={<Navigate to="/contact" replace />} />
            <Route path="/investors" element={<Navigate to="/contact" replace />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/success-stories" element={<SuccessStories />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/legal" element={<Legal />} />
            <Route path="/waitlist" element={<Waitlist />} />
            <Route path="/blog" element={<Navigate to="/explore" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      {!hideCTA && <GlobalCTA />}
      {!hideFooter && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
