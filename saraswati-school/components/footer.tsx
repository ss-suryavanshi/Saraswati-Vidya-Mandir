export default function Footer() {
  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Facilities", href: "#facilities" },
    { name: "Admissions", href: "#contact" },
    { name: "Contact", href: "#contact" },
  ]

  return (
    <footer className="bg-gray-900 text-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* School Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <span className="text-lg font-serif text-primary-foreground">सा</span>
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold">Saraswati Vidya Mandir</h3>
                <p className="text-gray-400 text-sm">Buxar</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Excellence in Education Since 2005. CBSE Affiliated School committed to holistic development and character
              building.
            </p>
            <p className="text-primary font-medium text-sm">सा विद्या या विमुक्तये</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-primary transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Info</h4>
            <div className="space-y-3 text-sm">
              <p className="text-gray-400">
                <span className="text-white font-medium">Address:</span>
                <br />
                Ara Road, Ahirauli, Buxar, Bihar – 802116
              </p>
              <p className="text-gray-400">
                <span className="text-white font-medium">Phone:</span>
                <br />
                +91-87092 31656
              </p>
              <p className="text-gray-400">
                <span className="text-white font-medium">Email:</span>
                <br />
                svmbxr@gmail.com
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400 text-sm">© 2024 Saraswati Vidya Mandir, Buxar. All rights reserved.</p>
          <p className="text-gray-500 text-xs mt-2">Managed by Bharati Shiksha Samiti | CBSE Affiliation No. 330460</p>
        </div>
      </div>
    </footer>
  )
}
