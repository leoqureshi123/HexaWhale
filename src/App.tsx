// Line 1: Import BrowserRouter, Routes, and Route from react-router-dom for client-side routing
import { BrowserRouter, Routes, Route } from "react-router-dom"
// Line 2: Import Home page component from pages directory
import Home from "./pages/home"
// Line 3: Import Bfcm page component from pages directory
import Bfcm from "./pages/Bfcm"

// Line 4: Import Navbar component for navigation across all pages
import Navbar from "./components/Navbar"
import Mobychats  from "./pages/Moby_chat.tsx"
import Sonarsend  from "./pages/Sonarsend.tsx"
import SonarOptimizePage from "./pages/SonarOptimize.tsx"
import WhatsNew from "./pages/WhatsNew.tsx"
import Dataplatform from "./pages/Dataplatform.tsx"
import Prebuilt from "./pages/Prebuilt.tsx"
import Pricing from "./pages/Pricing.tsx"










// Import React and Suspense for lazy loading
import React, { Suspense } from "react"

// Lazy load components - they will only be loaded when needed
const Bookdemo = React.lazy(() => import("./components/BookDemo.tsx"))
const IdentitySection = React.lazy(() => import("./components/AdvanceIdentity.tsx"))
const Attribution = React.lazy(() => import("./components/attribution.tsx"))
const MarketingMixModeling = React.lazy(() => import("./components/Marketing-mix.tsx"))
const MobyAgents = React.lazy(() => import("./components/Moby-agents.tsx"))
// Remove the incorrect SonarOptimize import

// Line 5: Main App functional component declaration
function App() {
  // Line 6: Return JSX structure for the entire application
  return (
    <BrowserRouter>
      {/* Line 7: Navbar component rendered on all pages for consistent navigation */}
      <Navbar />
      {/* Line 8: Routes container component defining all application routes */}
      <Routes>
        {/* Line 9: Route component for home page - root path renders Home component */}
        <Route path="/" element={
          <Suspense fallback={<div>Loading...</div>}>
            <Home />
          </Suspense>
        } />
        {/* Line 10: Route component for BFCM page - /bfcm path renders Bfcm component */}
        <Route path="/bfcm" element={
          <Suspense fallback={<div>Loading...</div>}>
            <Bfcm />
          </Suspense>
        } />
        <Route path="/bookdemo" element={
          <Suspense fallback={<div>Loading...</div>}>
            <Bookdemo />
          </Suspense>
        } />

        <Route path="/pricing" element={
          <Suspense fallback={<div>Loading...</div>}>
            <Pricing />
          </Suspense>
        } />
        <Route path="/advance-identity" element={
          <Suspense fallback={<div>Loading...</div>}>
            <IdentitySection />
          </Suspense>
        } />
        <Route path="/attribution" element={
          <Suspense fallback={<div>Loading...</div>}>
            <Attribution />
          </Suspense>
        } />
        <Route path="/MarketingMixModeling" element={
          <Suspense fallback={<div>Loading...</div>}>
            <MarketingMixModeling />
          </Suspense>
        } />
        <Route path="/moby-agents" element={
          <Suspense fallback={<div>Loading...</div>}>
            <MobyAgents />
          </Suspense>
        } />
        <Route path="/moby-chats" element={
          <Suspense fallback={<div>Loading...</div>}>
            <Mobychats />
          </Suspense>
        } />
        <Route path="/Flow_Enrichment" element={
         
            <Sonarsend/>
        
        } />
         <Route path="/Sonar-optimize" element={
         
            <SonarOptimizePage/>
        
        } />

         <Route path="/whatsnew" element={
         
            <WhatsNew/>
        
        } />

        <Route path="/data-platform" element={
         
            <Dataplatform/>
        
        } />

        <Route path="/pre-built-analytics" element={
         
            <Prebuilt/>
        
        } />

      

      </Routes>
    </BrowserRouter>
  )
}

// Line 11: Default export statement making App component available for import
export default App