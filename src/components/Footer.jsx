import React from 'react'
import { Facebook, Instagram, Twitter, Mail, Phone } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-text-primary text-white py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Club Info */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">NK</span>
              </div>
              <div>
                <h3 className="font-semibold">Nohejbalový Klub Opava</h3>
                <p className="text-sm text-gray-300">Oficiální stránky</p>
              </div>
            </div>
            <p className="text-gray-300 mb-4">
              Jsme tradičním klubem s více než 35letou historií. Věnujeme se rozvoji nohejbalu 
              v regionu a výchově mladých talentů.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Rychlé odkazy</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#club" className="hover:text-primary transition-colors">O klubu</a></li>
              <li><a href="#team" className="hover:text-primary transition-colors">Náš tým</a></li>
              <li><a href="#matches" className="hover:text-primary transition-colors">Zápasy</a></li>
              <li><a href="#news" className="hover:text-primary transition-colors">Novinky</a></li>
              <li><a href="#gallery" className="hover:text-primary transition-colors">Galerie</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Kontakt</h4>
            <div className="space-y-2 text-gray-300">
              <div className="flex items-center space-x-2">
                <Mail size={16} />
                <a href="mailto:info@nkopava.cz" className="hover:text-primary transition-colors">
                  info@nkopava.cz
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Phone size={16} />
                <a href="tel:+420123456789" className="hover:text-primary transition-colors">
                  +420 123 456 789
                </a>
              </div>
              <div className="mt-4">
                <p className="text-sm">Sportovní hala Opava</p>
                <p className="text-sm">Hradecká 1234, 746 01 Opava</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-600 mt-8 pt-8 text-center text-gray-300">
          <p>&copy; 2024 Nohejbalový Klub Opava. Všechna práva vyhrazena.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer