import React, { useState } from 'react'
import { Calendar, Clock, MapPin } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'

const MatchSchedule = () => {
  const [activeTab, setActiveTab] = useState('upcoming')

  const matches = [
    {
      matchId: 1,
      dateTime: "2024-02-15T18:00",
      opponent: "TJ Ostrava",
      venue: "Domácí - Sportovní hala Opava",
      homeScore: null,
      awayScore: null,
      status: "upcoming"
    },
    {
      matchId: 2,
      dateTime: "2024-02-22T19:30",
      opponent: "SK Frýdek-Místek",
      venue: "Venkovní - Hala Frýdek-Místek",
      homeScore: null,
      awayScore: null,
      status: "upcoming"
    },
    {
      matchId: 3,
      dateTime: "2024-02-08T18:00",
      opponent: "Karviná HC",
      venue: "Domácí - Sportovní hala Opava",
      homeScore: 3,
      awayScore: 1,
      status: "completed"
    },
    {
      matchId: 4,
      dateTime: "2024-02-01T20:00",
      opponent: "HC Havířov",
      venue: "Venkovní - Zimní stadion Havířov",
      homeScore: 2,
      awayScore: 4,
      status: "completed"
    }
  ]

  const upcomingMatches = matches.filter(match => match.status === 'upcoming')
  const completedMatches = matches.filter(match => match.status === 'completed')

  const formatDate = (dateTimeString) => {
    const date = new Date(dateTimeString)
    return date.toLocaleDateString('cs-CZ', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  const formatTime = (dateTimeString) => {
    const date = new Date(dateTimeString)
    return date.toLocaleTimeString('cs-CZ', { 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }

  const MatchCard = ({ match }) => (
    <Card className="p-6 hover:shadow-lg transition-shadow">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Calendar size={16} className="text-primary" />
            <span className="text-sm text-text-secondary">{formatDate(match.dateTime)}</span>
          </div>
          <h3 className="heading-3 text-text-primary mb-2">
            NK Opava vs {match.opponent}
          </h3>
          <div className="flex items-center gap-4 text-sm text-text-secondary">
            <div className="flex items-center gap-1">
              <Clock size={14} />
              <span>{formatTime(match.dateTime)}</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin size={14} />
              <span>{match.venue}</span>
            </div>
          </div>
        </div>
        
        {match.status === 'completed' ? (
          <div className="text-right">
            <div className="text-2xl font-bold text-text-primary">
              {match.homeScore} : {match.awayScore}
            </div>
            <div className={`text-sm font-medium ${
              match.homeScore > match.awayScore ? 'text-green-600' : 'text-red-600'
            }`}>
              {match.homeScore > match.awayScore ? 'Výhra' : 'Prohra'}
            </div>
          </div>
        ) : (
          <div className="text-right">
            <div className="text-primary font-medium">Nadcházející</div>
            <Button variant="outline" size="sm" className="mt-2">
              Přidat do kalendáře
            </Button>
          </div>
        )}
      </div>
    </Card>
  )

  return (
    <div className="max-w-6xl mx-auto px-6">
      <div className="text-center mb-12">
        <h2 className="heading-1 text-text-primary mb-4">Rozpis zápasů</h2>
        <p className="text-lg text-text-secondary max-w-3xl mx-auto">
          Sledujte nadcházející zápasy a výsledky našeho týmu
        </p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center mb-8">
        <div className="bg-surface rounded-lg p-1 shadow-card">
          <Button
            variant={activeTab === 'upcoming' ? 'primary' : 'ghost'}
            onClick={() => setActiveTab('upcoming')}
            className="mr-1"
          >
            Nadcházející ({upcomingMatches.length})
          </Button>
          <Button
            variant={activeTab === 'results' ? 'primary' : 'ghost'}
            onClick={() => setActiveTab('results')}
          >
            Výsledky ({completedMatches.length})
          </Button>
        </div>
      </div>

      {/* Match List */}
      <div className="space-y-4">
        {activeTab === 'upcoming' ? (
          upcomingMatches.length > 0 ? (
            upcomingMatches.map(match => (
              <MatchCard key={match.matchId} match={match} />
            ))
          ) : (
            <Card className="p-8 text-center">
              <p className="text-text-secondary">Žádné nadcházející zápasy</p>
            </Card>
          )
        ) : (
          completedMatches.length > 0 ? (
            completedMatches.map(match => (
              <MatchCard key={match.matchId} match={match} />
            ))
          ) : (
            <Card className="p-8 text-center">
              <p className="text-text-secondary">Žádné dokončené zápasy</p>
            </Card>
          )
        )}
      </div>
    </div>
  )
}

export default MatchSchedule