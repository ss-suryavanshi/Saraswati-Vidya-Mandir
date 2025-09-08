import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, Users, School, Trophy, Microscope, Palette, Flag, BookOpen } from "lucide-react"

export default function Academics() {
  const stats = [
    { icon: Users, label: "Students", value: "~917" },
    { icon: GraduationCap, label: "Teachers", value: "~35" },
    { icon: School, label: "Classrooms", value: "23" },
    { icon: Trophy, label: "Years of Excellence", value: "19+" },
  ]

  const activities = [
    { icon: Microscope, name: "Science Fairs" },
    { icon: Trophy, name: "Sports" },
    { icon: Flag, name: "NCC" },
    { icon: Users, name: "Scouts & Guides" },
    { icon: Palette, name: "Art & Craft" },
    { icon: BookOpen, name: "Youth Parliament" },
    { icon: GraduationCap, name: "Workshops" },
    { icon: School, name: "Cultural Events" },
  ]

  return (
    <section id="academics" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-800 mb-6">Academic Excellence</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-amber-400 mx-auto mb-8"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <Card className="p-8 shadow-lg border-0 bg-gradient-to-br from-primary/5 to-amber-50">
              <CardContent className="p-0">
                <h3 className="font-serif text-2xl font-semibold text-gray-800 mb-6">CBSE Affiliation & Recognition</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm">
                    <span className="font-medium text-gray-700">CBSE Affiliation No.</span>
                    <span className="font-bold text-primary">330460</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm">
                    <span className="font-medium text-gray-700">School Code</span>
                    <span className="font-bold text-primary">50410</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm">
                    <span className="font-medium text-gray-700">Classes Offered</span>
                    <span className="font-bold text-primary">LKG to XII</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <Card
                key={index}
                className="p-6 text-center shadow-lg hover:shadow-xl transition-shadow duration-300 border-0 bg-gradient-to-br from-white to-primary/5"
              >
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="h-8 w-8 text-primary" />
                  </div>
                  <div className="text-2xl font-bold text-gray-800 mb-2">{stat.value}</div>
                  <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-serif text-2xl md:text-3xl font-semibold text-gray-800 text-center mb-12">
            Co-Curricular Activities
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {activities.map((activity, index) => (
              <Card
                key={index}
                className="p-6 text-center shadow-md hover:shadow-lg transition-all duration-300 border-0 bg-gradient-to-br from-amber-50 to-orange-50 hover:scale-105"
              >
                <CardContent className="p-0">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <activity.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h4 className="font-medium text-gray-800 text-sm text-balance">{activity.name}</h4>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
