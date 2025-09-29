import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import { type Collection } from '@/lib/supabase'

interface CollectionCardProps {
  collection: Collection
  onViewProducts: (collectionId: string) => void
}

export const CollectionCard = ({ collection, onViewProducts }: CollectionCardProps) => {
  return (
    <Card className="baby-card border-0 overflow-hidden group hover:shadow-xl hover:shadow-pink-200/30 transition-all duration-300 hover:-translate-y-1">
      <CardContent className="p-0">
        <div className="aspect-[4/3] bg-gradient-to-br from-pink-50 to-blue-50 overflow-hidden relative">
          {collection.image ? (
            <img 
              src={collection.image} 
              alt={collection.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-stone-400 text-sm bg-gradient-to-br from-pink-50 to-blue-50">
              <div className="text-center">
                <div className="w-12 h-12 bg-baby-pink-200 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-baby-pink-600 font-bold">PT</span>
                </div>
                <span>Imagen próximamente</span>
              </div>
            </div>
          )}
          
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>
        
        <div className="p-6">
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-stone-800 font-bold text-xl line-clamp-1 group-hover:text-baby-pink-600 transition-colors">
              {collection.name}
            </h3>
            {collection.featured && (
              <span className="bg-gradient-to-r from-baby-yellow-400 to-baby-yellow-500 text-white text-xs px-3 py-1 rounded-full font-medium shadow-lg">
                ⭐ Destacado
              </span>
            )}
          </div>
          
          {collection.description && (
            <p className="text-stone-600 text-sm mb-4 line-clamp-2 leading-relaxed">
              {collection.description}
            </p>
          )}
          
          <Button 
            variant="outline" 
            className="w-full border-baby-pink-300 text-baby-pink-600 hover:bg-baby-pink-500 hover:text-white hover:border-baby-pink-500 transition-all duration-300 rounded-full font-medium group"
            onClick={() => onViewProducts(collection.id)}
          >
            <span>Ver Productos</span>
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}