import { Card, CardContent } from "@/components/ui/card"
import { Bus, BookOpen, Laptop, Wifi, FlaskConical, Users } from "lucide-react"

export default function Facilities() {
  const facilities = [
    {
      icon: Bus,
      title: "Air-Conditioned Transport",
      description: "Safe and comfortable transportation with modern air-conditioned buses for all students",
    },
    {
      icon: BookOpen,
      title: "Spacious Library",
      description: "Well-equipped library with extensive collection of books, magazines, newspapers, and journals",
    },
    {
      icon: Laptop,
      title: "Computer Labs & Wi-Fi",
      description: "General science lab and 2 modern computer labs with campus-wide Wi-Fi connectivity",
    },
  ]

  return (
    <section id="facilities" className="py-20 px-4 bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-800 mb-6">World-Class Facilities</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-amber-400 mx-auto mb-8"></div>
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Our state-of-the-art facilities provide students with the best environment for learning, growth, and
            development.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {facilities.map((facility, index) => (
            <Card
              key={index}
              className="group hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl border-0 bg-white/80 backdrop-blur-sm"
            >
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-primary to-amber-400 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <facility.icon className="h-10 w-10 text-white" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-gray-800 mb-4 text-balance">{facility.title}</h3>
                <p className="text-gray-600 leading-relaxed text-balance">{facility.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Facilities Grid */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center p-6 bg-white/60 rounded-xl shadow-md">
            <FlaskConical className="h-8 w-8 text-primary mx-auto mb-3" />
            <h4 className="font-semibold text-gray-800 text-sm">Science Labs</h4>
          </div>
          <div className="text-center p-6 bg-white/60 rounded-xl shadow-md">
            <Users className="h-8 w-8 text-primary mx-auto mb-3" />
            <h4 className="font-semibold text-gray-800 text-sm">Sports Complex</h4>
          </div>
          <div className="text-center p-6 bg-white/60 rounded-xl shadow-md">
            <Wifi className="h-8 w-8 text-primary mx-auto mb-3" />
            <h4 className="font-semibold text-gray-800 text-sm">Wi-Fi Campus</h4>
          </div>
          <div className="text-center p-6 bg-white/60 rounded-xl shadow-md">
            <BookOpen className="h-8 w-8 text-primary mx-auto mb-3" />
            <h4 className="font-semibold text-gray-800 text-sm">Digital Library</h4>
          </div>
        </div>
      </div>
    </section>
  )
}
