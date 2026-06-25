import Hero from '../components/Hero'
import ServiceCategories from '../components/ServiceCategories'
import ServiceCarousel from '../components/ServiceCarousel'
import HowItWorks from '../components/HowItWorks'
import TopProfessionals from '../components/TopProfessionals'
import TrustStats from '../components/TrustStats'
import Testimonials from '../components/Testimonials'
import CTABanner from '../components/CTABanner'

const applianceRepair = [
  { image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=400&q=80', bg: '#f1f5f9', title: 'Automatic top load machine check-up', rating: '4.77', reviews: '362K', price: '199' },
  { image: 'https://volttap.in/wp-content/uploads/2025/11/SKU-0057_2-1743511405541.webp', bg: '#e0f2fe', title: 'Foam-jet service (2 ACs)', rating: '4.76', reviews: '2.2M', price: '1,148', originalPrice: '1,190' },
  { image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHKRMABy4iP9sXecMXqctqK8VoJ0SlSzeR_w&s', bg: '#ecfdf5', title: 'Water purifier filter check-up', rating: '4.80', reviews: '129K', price: '299' },
  { image: 'https://www.dial-to-repair.com/slider/fridge-repair/fridge-repair.jpeg', bg: '#fef3c7', title: 'refrigrator check-up', rating: '4.75', reviews: '88K', price: '199' },
]


function Home() {
  return (
    <>
      <Hero />
      <ServiceCategories />
      <ServiceCarousel title="Appliance repair & service" showSeeAll={true} items={applianceRepair} />
      <HowItWorks />
      <TrustStats />
      <TopProfessionals />
      <Testimonials />
      <CTABanner />
    </>
  )
}

export default Home
