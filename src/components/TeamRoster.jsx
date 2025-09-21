import React from 'react'
import Card from './ui/Card'

const TeamRoster = () => {
  const teams = [
    {
      teamId: 1,
      teamName: "A-tým",
      players: [
        { playerId: 1, name: "Jan Novák", position: "Útočník", photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face", bio: "Kapitán týmu s 15letou zkušeností" },
        { playerId: 2, name: "Petr Svoboda", position: "Obránce", photoUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face", bio: "Spolehlivý obránce a mentor mladých hráčů" },
        { playerId: 3, name: "Tomáš Dvořák", position: "Brankář", photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face", bio: "Zkušený brankář s rychlými reflexy" },
        { playerId: 4, name: "Martin Procházka", position: "Útočník", photoUrl: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=150&h=150&fit=crop&crop=face", bio: "Mladý talent s velkým potenciálem" }
      ]
    },
    {
      teamId: 2,
      teamName: "B-tým", 
      players: [
        { playerId: 5, name: "David Černý", position: "Útočník", photoUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face", bio: "Perspektivní hráč s dobrou technikou" },
        { playerId: 6, name: "Jakub Veselý", position: "Obránce", photoUrl: "https://images.unsplash.com/photo-1557862921-37829c790f19?w=150&h=150&fit=crop&crop=face", bio: "Mladý obránce s velkým nasazením" }
      ]
    }
  ]

  return (
    <div className="max-w-6xl mx-auto px-6">
      <div className="text-center mb-12">
        <h2 className="heading-1 text-text-primary mb-4">Náš tým</h2>
        <p className="text-lg text-text-secondary max-w-3xl mx-auto">
          Seznamte se s hráči, kteří reprezentují barvy našeho klubu
        </p>
      </div>

      <div className="space-y-12">
        {teams.map((team) => (
          <div key={team.teamId}>
            <h3 className="heading-2 text-text-primary mb-6 text-center">{team.teamName}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.players.map((player) => (
                <Card key={player.playerId} className="p-6 text-center hover:shadow-lg transition-shadow">
                  <div className="mb-4">
                    <img
                      src={player.photoUrl}
                      alt={player.name}
                      className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-primary/20"
                    />
                  </div>
                  <h4 className="font-semibold text-text-primary mb-1">{player.name}</h4>
                  <p className="text-sm text-primary font-medium mb-2">{player.position}</p>
                  <p className="caption text-text-secondary">{player.bio}</p>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TeamRoster