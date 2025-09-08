import { Card, CardContent } from "@/components/ui/card"
import { Target, Heart, Users, Award, BookOpen, Globe } from "lucide-react"

export default function AboutUs() {
  const objectives = [
    {
      icon: Heart,
      title: "Hindutva & Patriotism",
      description: "Committed to Hindutva and infused with patriotic fervor",
    },
    {
      icon: Users,
      title: "Holistic Development",
      description: "Fully developed physically, vitally, mentally and spiritually",
    },
    {
      icon: Target,
      title: "Life Skills",
      description: "Capable of successfully facing challenges of day-to-day life situations",
    },
    {
      icon: Award,
      title: "Service Dedication",
      description: "Dedicated to the service of brothers and sisters in need",
    },
    {
      icon: BookOpen,
      title: "Social Justice",
      description: "Liberation from social evils and injustice for all",
    },
    {
      icon: Globe,
      title: "Nation Building",
      description: "Contributing to building a harmonious, prosperous and culturally rich Nation",
    },
  ]

  return (
    <section id="about" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-800 mb-6">About Saraswati Vidya Mandir</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-amber-400 mx-auto mb-8"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <Card className="p-8 shadow-lg border-0 bg-gradient-to-br from-amber-50 to-orange-50">
              <CardContent className="p-0">
                <h3 className="font-serif text-2xl font-semibold text-gray-800 mb-4">Our Heritage</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Established in <strong>2005</strong>, Saraswati Vidya Mandir is a co-educational CBSE-affiliated
                  school managed by <strong>Bharati Shiksha Samiti</strong>. We are committed to providing quality
                  education that nurtures both academic excellence and character development.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Our school stands as a beacon of traditional values combined with modern educational practices,
                  preparing students to become responsible citizens and future leaders of our nation.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="relative">
            <div className="aspect-video bg-gradient-to-br from-primary/10 to-amber-100 rounded-xl overflow-hidden shadow-lg">
              <img src="/placeholder-bnnv9.png" alt="School Campus" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-serif text-2xl md:text-3xl font-semibold text-gray-800 text-center mb-12">
            Our Aim & Objectives
          </h3>
          <p className="text-center text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
            To develop a National System of Education which would help to build a generation of young men and women that
            is:
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {objectives.map((objective, index) => (
              <Card
                key={index}
                className="p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border-0 bg-gradient-to-br from-white to-amber-50/50"
              >
                <CardContent className="p-0 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <objective.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h4 className="font-semibold text-gray-800 mb-3 text-balance">{objective.title}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed text-balance">{objective.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
