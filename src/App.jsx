import { CommerceProvider } from './context/EnquiryContext.jsx'

import Navbar from './components/sections/Navbar.jsx'
import Hero from './components/sections/Hero.jsx'
import ProductBuyBox from './components/sections/ProductBuyBox.jsx'
import HardwareDeepDive from './components/sections/HardwareDeepDive.jsx'
import TargetCustomers from './components/sections/TargetCustomers.jsx'
import ProblemSection from './components/sections/ProblemSection.jsx'
import SolutionSection from './components/sections/SolutionSection.jsx'
import WarehouseUseCases from './components/sections/WarehouseUseCases.jsx'
import HowItWorks from './components/sections/HowItWorks.jsx'
import AIDemo from './components/sections/AIDemo.jsx'
import Features from './components/sections/Features.jsx'
import IndustryValidation from './components/sections/IndustryValidation.jsx'
import Benefits from './components/sections/Benefits.jsx'
import PurchaseSection from './components/sections/PurchaseSection.jsx'
import Footer from './components/sections/Footer.jsx'

import CheckoutModal from './components/sections/CheckoutModal.jsx'
import EnquiryModal from './components/sections/EnquiryModal.jsx'
import StickyBuyBar from './components/sections/StickyBuyBar.jsx'

export default function App() {
  return (
    <CommerceProvider>
      <Navbar />

      <main>
        {/* first screen: slides, heading, one-line description, buy now */}
        <Hero />
        {/* the buy box, with the hover turntable */}
        <ProductBuyBox />
        {/* the technical viewer, with drag-to-rotate */}
        <HardwareDeepDive />

        <TargetCustomers />
        <ProblemSection />
        <SolutionSection />
        <WarehouseUseCases />
        <HowItWorks />
        <AIDemo />
        <Features />
        <IndustryValidation />
        <Benefits />
        <PurchaseSection />
      </main>

      <Footer />

      <StickyBuyBar />
      <CheckoutModal />
      <EnquiryModal />
    </CommerceProvider>
  )
}
