import React from 'react'
import { Calendar, User } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'

const NewsHub = () => {
  const news = [
    {
      newsId: 1,
      title: "Velké vítězství nad týmem z Karviné",
      content: "Náš tým předvedl skvělý výkon a porazil silného soupeře z Karviné výsledkem 3:1. Hráči ukázali výbornou týmovou spolupráci a bojovnost.",
      author: "Jan Novák",
      publishDate: "2024-02-09",
      imageUrl: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=600&h=400&fit=crop"
    },
    {
      newsId: 2,
      title: "Nový hráč posílil náš A-tým",
      content: "S radostí oznamujeme, že se k našemu A-týmu připojil zkušený hráč Martin Procházka. Věříme, že jeho zkušenosti pomohou týmu dosáhnout ještě lepších výsledků.",
      author: "Petr Svoboda",
      publishDate: "2024-02-05",
      imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop"
    },
    {
      newsId: 3,
      title: "Tradiční turnaj o pohár města Opavy",
      content: "Již tradičně pořádáme turnaj o pohár města Opavy. Letos se turnaje zúčastní 8 týmů z celého regionu. Srdečně zveme všechny fanoušky.",
      author: "Tomáš Dvořák",
      publishDate: "2024-01-28",
      imageUrl: "https://images.unsplash.com/photo-1594736797933-d0c18c93e263?w=600&h=400&fit=crop"
    }
  ]

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('cs-CZ', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  return (
    <div className="max-w-6xl mx-auto px-6">
      <div className="text-center mb-12">
        <h2 className="heading-1 text-text-primary mb-4">Novinky a aktuality</h2>
        <p className="text-lg text-text-secondary max-w-3xl mx-auto">
          Nejnovější zprávy z našeho klubu a zprávy o nadcházejících událostech
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
        {news.map((article) => (
          <Card key={article.newsId} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="aspect-video overflow-hidden">
              <img
                src={article.imageUrl}
                alt={article.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-6">
              <div className="flex items-center gap-4 text-sm text-text-secondary mb-3">
                <div className="flex items-center gap-1">
                  <Calendar size={14} />
                  <span>{formatDate(article.publishDate)}</span>
                </div>
                <div className="flex items-center gap-1">
                  <User size={14} />
                  <span>{article.author}</span>
                </div>
              </div>
              
              <h3 className="heading-3 text-text-primary mb-3 line-clamp-2">
                {article.title}
              </h3>
              
              <p className="body-text text-text-secondary mb-4 line-clamp-3">
                {article.content}
              </p>
              
              <Button variant="outline" size="sm" className="w-full">
                Číst více
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <div className="text-center mt-12">
        <Button variant="primary" size="lg">
          Zobrazit všechny novinky
        </Button>
      </div>
    </div>
  )
}

export default NewsHub