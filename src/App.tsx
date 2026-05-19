import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { RootLayout } from '@/src/layouts/RootLayout';
import { ThemeProvider } from '@/src/context/ThemeContext';
import Home from '@/src/pages/Home';
import { Suspense, lazy } from 'react';

// Lazy load pages for performance
const Discovery = lazy(() => import('@/src/pages/Discovery'));
const PropertyDetails = lazy(() => import('@/src/pages/PropertyDetails'));
const UserDashboard = lazy(() => import('@/src/pages/UserDashboard'));
const AgentDashboard = lazy(() => import('@/src/pages/AgentDashboard'));
const AdminDashboard = lazy(() => import('@/src/pages/AdminDashboard'));
const Investment = lazy(() => import('@/src/pages/Investment'));
const Metaverse = lazy(() => import('@/src/pages/Metaverse'));
const Intelligence = lazy(() => import('@/src/pages/Intelligence'));
const SignIn = lazy(() => import('@/src/pages/SignIn'));
const SignUp = lazy(() => import('@/src/pages/SignUp'));
const About = lazy(() => import('@/src/pages/About'));
const Contact = lazy(() => import('@/src/pages/Contact'));

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Suspense fallback={
          <div className="h-screen w-full bg-[#050505] flex items-center justify-center">
            <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin" />
          </div>
        }>
          <Routes>
            <Route path="/" element={<RootLayout />}>
              <Route index element={<Home />} />
              <Route path="discover" element={<Discovery />} />
              <Route path="property/:id" element={<PropertyDetails />} />
              <Route path="investment" element={<Investment />} />
              <Route path="metaverse" element={<Metaverse />} />
              <Route path="intelligence" element={<Intelligence />} />
              <Route path="about" element={<About />} />
              <Route path="contact" element={<Contact />} />
              <Route path="signin" element={<SignIn />} />
              <Route path="signup" element={<SignUp />} />
              <Route path="dashboard" element={<UserDashboard />} />
              <Route path="agent" element={<AgentDashboard />} />
              <Route path="admin" element={<AdminDashboard />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ThemeProvider>
  );
}
