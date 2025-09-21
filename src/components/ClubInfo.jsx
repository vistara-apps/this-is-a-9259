import React from 'react'
import Card from './ui/Card'

const ClubInfo = () => {
  const clubData = {
    clubName: "Nohejbalový Klub Opava",
    history: "Založen v roce 1985, náš klub má dlouhou tradici v nohejbalu. Za více než 35 let existence jsme vychovali mnoho talentovaných hráčů a dosáhli významných úspěchů na regionální i národní úrovni.",
    values: ["Týmový duch", "Fair play", "Rozvoj talentu", "Komunita", "Tradice"],
    contactEmail: "info@nkopava.cz",
    location: "Opava, Česká republika"
  }

  return (
    <div className="max-w-6xl mx-auto px-6">
      <div className="text-center mb-12">
        <h2 className="heading-1 text-text-primary mb-4">O našem klubu</h2>
        <p className="text-lg text-text-secondary max-w-3xl mx-auto">
          Poznejte historii, hodnoty a tradice Nohejbalového klubu Opava
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Club History */}
        <Card className="p-8">
          <h3 className="heading-3 text-text-primary mb-4">Historie klubu</h3>
          <p className="body-text text-text-secondary mb-6">
            {clubData.history}
          </p>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-text-secondary">Založen:</span>
              <span className="font-semibold text-text-primary">1985</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary">Členů:</span>
              <span className="font-semibold text-text-primary">45+</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary">Týmů:</span>
              <span className="font-semibold text-text-primary">3</span>
            </div>
          </div>
        </Card>

        {/* Club Values */}
        <Card className="p-8">
          <h3 className="heading-3 text-text-primary mb-4">Naše hodnoty</h3>
          <div className="space-y-3 mb-6">
            {clubData.values.map((value, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="body-text text-text-primary">{value}</span>
              </div>
            ))}
          </div>
          <div className="pt-4 border-t border-gray-200">
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <span className="text-text-secondary">Email:</span>
                <a href={`mailto:${clubData.contactEmail}`} className="text-primary hover:underline">
                  {clubData.contactEmail}
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-text-secondary">Lokace:</span>
                <span className="text-text-primary">{clubData.location}</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default ClubInfo