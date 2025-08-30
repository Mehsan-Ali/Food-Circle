import Hero from '../components/Hero'
import Header from '../components/Header'
import Statics from '../components/Statics'
import Services from '../components/Services'
import TTestimonials from '../components/TTestimonials'
import Footer from '../components/Footer'
import CTASection from '../components/CTASection'

const Home = () => {
    return (
        <div className='min-h-screen bg-[#cbc9c6] p-6'>
            <Header />
            <Hero />
            <Statics />
            <Services />
            <TTestimonials />
            <CTASection/>
            <Footer />
        </div>
    )
}

export default Home
