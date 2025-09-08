import { Card, CardContent } from "@/components/ui/card"
import { User } from "lucide-react"

export default function Leadership() {
  const leaders = [
    {
      name: "Manoranjan Kumar",
      position: "Principal",
      image: "/professional-male-principal.png",
    },
    {
      name: "Mithilesh Rai",
      position: "Vice Principal",
      image: "/male-vice-principal-portrait.png",
    },
  ]

  return (
    <section id="leadership" className="py-20 px-4 bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-800 mb-6">Our Leadership</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-amber-400 mx-auto mb-8"></div>
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Meet the dedicated leaders who guide our institution towards excellence in education and character
            development.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {leaders.map((leader, index) => (
            <Card
              key={index}
              className="group overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 border-0 bg-white"
            >
              <CardContent className="p-0">
                <div className="aspect-square bg-gradient-to-br from-primary/10 to-amber-100 overflow-hidden">
                  <img
                    src={leader.image || "/placeholder.svg"}
                    alt={leader.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-8 text-center">
                  <h3 className="font-serif text-xl font-semibold text-gray-800 mb-2">{leader.name}</h3>
                  <p className="text-primary font-medium mb-4">{leader.position}</p>
                  <div className="w-16 h-1 bg-gradient-to-r from-primary to-amber-400 mx-auto"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Card className="p-8 shadow-lg border-0 bg-white/80 backdrop-blur-sm max-w-2xl mx-auto">
            <CardContent className="p-0">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <User className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-gray-800 mb-4">Experienced Leadership Team</h3>
              <p className="text-gray-600 leading-relaxed">
                Our leadership team brings decades of educational experience and is committed to fostering an
                environment where every student can achieve their full potential through quality education and moral
                values.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
