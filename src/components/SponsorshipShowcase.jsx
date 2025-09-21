import React from 'react'
import { ExternalLink, Star, CheckCircle } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'

const SponsorshipShowcase = () => {
  const currentSponsors = [
    {
      sponsorId: 1,
      name: "SportShop Opava",
      logoUrl: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=200&h=100&fit=crop",
      website: "https://sportshop-opava.cz",
      description: "Kompletní sportovní vybavení pro všechny sporty",
      tier: "gold"
    },
    {
      sponsorId: 2,
      name: "Restaurace U Hanáka",
      logoUrl: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=200&h=100&fit=crop",
      website: "https://uhanak.cz",
      description: "Tradiční česká kuchyně v centru Opavy",
      tier: "silver"
    },
    {
      sponsorId: 3,
      name: "Auto Servis Novák",
      logoUrl: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=200&h=100&fit=crop",
      website: "https://autoservis-novak.cz",
      description: "Odborné auto servisy a prodej náhradních dílů",
      tier: "bronze"
    }
  ]

  const sponsorshipPackages = [
    {
      packageId: 1,
      name: "Zlaté sponzorství",
      price: "50 000 Kč/rok",
      tier: "gold",
      benefits: [
        "Logo na dresech hráčů",
        "Velký banner na stadionu",
        "Zmínka na sociálních sítích",
        "VIP vstupenky na všechny zápasy",
        "Firemní událost v prostorách klubu"
      ]
    },
    {
      packageId: 2,
      name: "Stříbrné sponzorství",
      price: "25 000 Kč/rok",
      tier: "silver",
      benefits: [
        "Logo na webových stránkách",
        "Střední banner na stadionu",
        "Zmínka v newsletteru",
        "4 vstupenky na každý domácí zápas"
      ]
    },
    {
      packageId: 3,
      name: "Bronzové sponzorství",
      price: "10 000 Kč/rok",
      tier: "bronze",
      benefits: [
        "Logo na webových stránkách",
        "Malý banner na stadionu",
        "2 vstupenky na každý domácí zápas"
      ]
    }
  ]

  const getTierColor = (tier) => {
    switch (tier) {
      case 'gold': return 'border-yellow-400 bg-yellow-50'
      case 'silver': return 'border-gray-400 bg-gray-50'
      case 'bronze': return 'border-orange-400 bg-orange-50'
      default: return 'border-gray-200 bg-white'
    }
  }

  const getTierIcon = (tier) => {
    switch (tier) {
      case 'gold': return <Star className="text-yellow-500" size={20} />
      case 'silver': return <Star className="text-gray-500" size={20} />
      case 'bronze': return <Star className="text-orange-500" size={20} />
      default: return null
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-6">
      <div className="text-center mb-12">
        <h2 className="heading-1 text-text-primary mb-4">Sponzoři a partneři</h2>
        <p className="text-lg text-text-secondary max-w-3xl mx-auto">
          Děkujeme našim sponzorům za podporu. Staňte se součástí naší klubové rodiny
        </p>
      </div>

      {/* Current Sponsors */}
      <div className="mb-16">
        <h3 className="heading-2 text-text-primary mb-8 text-center">Naši současní partneři</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {currentSponsors.map((sponsor) => (
            <Card key={sponsor.sponsorId} className={`p-6 text-center ${getTierColor(sponsor.tier)} border-2`}>
              <div className="flex justify-center items-center mb-4">
                {getTierIcon(sponsor.tier)}
                <span className="ml-2 text-sm font-medium capitalize">{sponsor.tier}</span>
              </div>
              
              <div className="mb-4">
                <img
                  src={sponsor.logoUrl}
                  alt={sponsor.name}
                  className="w-full h-20 object-cover rounded-md mx-auto"
                />
              </div>
              
              <h4 className="font-semibold text-text-primary mb-2">{sponsor.name}</h4>
              <p className="caption text-text-secondary mb-4">{sponsor.description}</p>
              
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => window.open(sponsor.website, '_blank')}
                className="w-full"
              >
                <ExternalLink size={14} className="mr-2" />
                Navštívit web
              </Button>
            </Card>
          ))}
        </div>
      </div>

      {/* Sponsorship Packages */}
      <div>
        <h3 className="heading-2 text-text-primary mb-8 text-center">Sponzorské balíčky</h3>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {sponsorshipPackages.map((pkg) => (
            <Card key={pkg.packageId} className={`p-8 ${getTierColor(pkg.tier)} border-2 hover:shadow-lg transition-shadow`}>
              <div className="text-center mb-6">
                <div className="flex justify-center items-center mb-2">
                  {getTierIcon(pkg.tier)}
                  <h4 className="heading-3 text-text-primary ml-2">{pkg.name}</h4>
                </div>
                <p className="text-2xl font-bold text-primary">{pkg.price}</p>
              </div>
              
              <div className="space-y-3 mb-8">
                {pkg.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="caption text-text-primary">{benefit}</span>
                  </div>
                ))}
              </div>
              
              <Button 
                variant="primary" 
                className="w-full"
                onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              >
                Kontaktovat nás
              </Button>
            </Card>
          ))}
        </div>
      </div>

      <div className="text-center mt-12">
        <p className="body-text text-text-secondary mb-4">
          Máte zájem o individuální sponzorský balíček?
        </p>
        <Button 
          variant="outline" 
          size="lg"
          onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
        >
          Kontaktujte nás pro více informací
        </Button>
      </div>
    </div>
  )
}

export default SponsorshipShowcase