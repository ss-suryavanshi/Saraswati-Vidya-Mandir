import Header from "@/components/header"
import DailyThought from "@/components/daily-thought"
import AboutUs from "@/components/about-us"
import Facilities from "@/components/facilities"
import Academics from "@/components/academics"
import Leadership from "@/components/leadership"
import Contact from "@/components/contact"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <DailyThought />
      <AboutUs />
      <Facilities />
      <Academics />
      <Leadership />
      <Contact />
      <Footer />
    </main>
  )
}
