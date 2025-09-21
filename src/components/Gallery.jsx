import React, { useState } from 'react'
import { Play, X } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'

const Gallery = () => {
  const [selectedMedia, setSelectedMedia] = useState(null)
  const [activeFilter, setActiveFilter] = useState('all')

  const galleryItems = [
    {
      itemId: 1,
      type: "image",
      url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=600&fit=crop",
      caption: "Vítězný zápas proti Karviné",
      uploadDate: "2024-02-09",
      category: "matches"
    },
    {
      itemId: 2,
      type: "image", 
      url: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop",
      caption: "Týmové foto A-týmu",
      uploadDate: "2024-02-05",
      category: "team"
    },
    {
      itemId: 3,
      type: "video",
      url: "https://images.unsplash.com/photo-1594736797933-d0c18c93e263?w=800&h=600&fit=crop",
      caption: "Sestřih z turnaje o pohár města",
      uploadDate: "2024-01-28",
      category: "events"
    },
    {
      itemId: 4,
      type: "image",
      url: "https://images.unsplash.com/photo-1609952022437-ad485a7eda8f?w=800&h=600&fit=crop",
      caption: "Trénink mladých hráčů",
      uploadDate: "2024-01-25",
      category: "training"
    },
    {
      itemId: 5,
      type: "image",
      url: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&h=600&fit=crop",
      caption: "Oslavy po vítězném zápase",
      uploadDate: "2024-01-20",
      category: "matches"
    },
    {
      itemId: 6,
      type: "video",
      url: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=600&fit=crop",
      caption: "Rozhovor s kapitánem týmu",
      uploadDate: "2024-01-15",
      category: "interviews"
    }
  ]

  const filters = [
    { id: 'all', label: 'Vše', count: galleryItems.length },
    { id: 'matches', label: 'Zápasy', count: galleryItems.filter(item => item.category === 'matches').length },
    { id: 'team', label: 'Tým', count: galleryItems.filter(item => item.category === 'team').length },
    { id: 'training', label: 'Tréninky', count: galleryItems.filter(item => item.category === 'training').length },
    { id: 'events', label: 'Akce', count: galleryItems.filter(item => item.category === 'events').length }
  ]

  const filteredItems = activeFilter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeFilter)

  const openModal = (item) => {
    setSelectedMedia(item)
  }

  const closeModal = () => {
    setSelectedMedia(null)
  }

  return (
    <div className="max-w-6xl mx-auto px-6">
      <div className="text-center mb-12">
        <h2 className="heading-1 text-text-primary mb-4">Fotogalerie</h2>
        <p className="text-lg text-text-secondary max-w-3xl mx-auto">
          Prohlédněte si fotografie a videa z našich zápasů, tréninků a klubových akcí
        </p>
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {filters.map((filter) => (
          <Button
            key={filter.id}
            variant={activeFilter === filter.id ? 'primary' : 'outline'}
            onClick={() => setActiveFilter(filter.id)}
            size="sm"
          >
            {filter.label} ({filter.count})
          </Button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <Card key={item.itemId} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
            <div 
              className="relative aspect-video overflow-hidden group"
              onClick={() => openModal(item)}
            >
              <img
                src={item.url}
                alt={item.caption}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              
              {/* Video Play Button */}
              {item.type === 'video' && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-colors">
                  <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center">
                    <Play size={24} className="text-primary ml-1" />
                  </div>
                </div>
              )}
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white text-sm font-medium">{item.caption}</p>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Modal */}
      {selectedMedia && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={closeModal}>
          <div className="relative max-w-4xl w-full max-h-full">
            <button
              onClick={closeModal}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
            >
              <X size={32} />
            </button>
            
            <div className="bg-white rounded-lg overflow-hidden">
              <img
                src={selectedMedia.url}
                alt={selectedMedia.caption}
                className="w-full h-auto max-h-[70vh] object-contain"
              />
              <div className="p-6">
                <h3 className="heading-3 text-text-primary mb-2">{selectedMedia.caption}</h3>
                <p className="text-text-secondary">
                  {new Date(selectedMedia.uploadDate).toLocaleDateString('cs-CZ', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Gallery