import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Heart, Shield, Truck } from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { CollectionCard } from '@/components/CollectionCard';
import { FloatingCart } from '@/components/FloatingCart';
import { EcommerceTemplate } from '@/templates/EcommerceTemplate';
import type { UseIndexLogicReturn } from '@/components/headless/HeadlessIndex';

/**
 * EDITABLE UI - IndexUI
 * 
 * Interfaz para tienda de bebés con diseño cálido y confiable
 */

interface IndexUIProps {
  logic: UseIndexLogicReturn;
}

export const IndexUI = ({ logic }: IndexUIProps) => {
  const {
    collections,
    blogs,
    loading,
    loadingCollections,
    loadingBlogs,
    searchTerm,
    selectedCollectionId,
    filteredProducts,
    setSearchTerm,
    handleViewCollectionProducts,
    handleShowAllProducts,
  } = logic;

  return (
    <EcommerceTemplate 
      showCart={true}
    >
      {/* Hero Section */}
      <section className="baby-gradient py-16 border-b border-pink-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-block animate-float mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-baby-pink-400 to-baby-pink-500 rounded-full flex items-center justify-center shadow-lg shadow-pink-200/50">
                <Heart className="h-10 w-10 text-white" />
              </div>
            </div>
            
            <h1 className="text-5xl font-bold mb-4">
              <span className="baby-text-gradient">Pequeños Tesoros</span>
            </h1>
            <p className="text-xl text-stone-600 mb-2">
              Todo lo que tu bebé necesita con amor y cuidado
            </p>
            <p className="text-lg text-stone-500 mb-8 max-w-2xl mx-auto">
              Ropa suave, alimentación saludable y accesorios seguros para los primeros años de vida. 
              Calidad garantizada y envíos a toda la República Mexicana.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-md mx-auto relative mb-8">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-stone-400 h-5 w-5" />
              <Input 
                type="text" 
                placeholder="Buscar productos para tu bebé..." 
                value={searchTerm} 
                onChange={(e) => setSearchTerm(e.target.value)} 
                className="pl-12 py-3 rounded-full border-pink-200 focus:border-pink-400 focus:ring-pink-400/20"
              />
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
              <div className="flex items-center justify-center space-x-2 text-stone-600">
                <Shield className="h-5 w-5 text-baby-pink-500" />
                <span className="text-sm font-medium">Productos Seguros</span>
              </div>
              <div className="flex items-center justify-center space-x-2 text-stone-600">
                <Truck className="h-5 w-5 text-baby-pink-500" />
                <span className="text-sm font-medium">Envío Gratis +$500</span>
              </div>
              <div className="flex items-center justify-center space-x-2 text-stone-600">
                <Heart className="h-5 w-5 text-baby-pink-500" />
                <span className="text-sm font-medium">Hecho con Amor</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Collections Section */}
      {!loadingCollections && collections.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-stone-800 mb-4">
                Nuestras Categorías
              </h2>
              <p className="text-lg text-stone-600 max-w-2xl mx-auto">
                Encuentra todo lo que necesitas para tu pequeño tesoro, organizado por categorías
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {collections.map((collection) => (
                <div key={collection.id} className="group">
                  <CollectionCard 
                    collection={collection} 
                    onViewProducts={handleViewCollectionProducts} 
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Products Section */}
      <section className="py-16 baby-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div className="text-center flex-1">
              <h2 className="text-3xl font-bold text-stone-800 mb-4">
                {selectedCollectionId 
                  ? `${collections.find(c => c.id === selectedCollectionId)?.name || 'Productos'}` 
                  : 'Productos Destacados'
                }
              </h2>
              <p className="text-lg text-stone-600">
                {selectedCollectionId 
                  ? 'Productos seleccionados especialmente para esta categoría'
                  : 'Los productos más queridos por las familias mexicanas'
                }
              </p>
            </div>
            {selectedCollectionId && (
              <Button 
                variant="outline" 
                onClick={handleShowAllProducts}
                className="ml-4 border-baby-pink-300 text-baby-pink-600 hover:bg-baby-pink-50"
              >
                Ver Todos los Productos
              </Button>
            )}
          </div>
          
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="baby-card rounded-2xl h-96 animate-pulse">
                  <div className="w-full h-48 bg-stone-200 rounded-t-2xl"></div>
                  <div className="p-4 space-y-3">
                    <div className="h-4 bg-stone-200 rounded"></div>
                    <div className="h-3 bg-stone-200 rounded w-3/4"></div>
                    <div className="h-6 bg-stone-200 rounded w-1/2"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <div key={product.id} className="group hover:scale-105 transition-transform duration-300">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-stone-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-stone-400" />
              </div>
              <p className="text-stone-500 text-lg">
                {searchTerm 
                  ? 'No encontramos productos que coincidan con tu búsqueda.' 
                  : 'No hay productos disponibles en este momento.'
                }
              </p>
              {searchTerm && (
                <Button 
                  variant="outline" 
                  onClick={() => setSearchTerm('')}
                  className="mt-4 border-baby-pink-300 text-baby-pink-600 hover:bg-baby-pink-50"
                >
                  Ver todos los productos
                </Button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-gradient-to-r from-baby-pink-50 to-baby-blue-50 border-t border-pink-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block animate-pulse-soft mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-baby-yellow-400 to-baby-yellow-500 rounded-full flex items-center justify-center shadow-lg shadow-yellow-200/50">
              <Heart className="h-8 w-8 text-white" />
            </div>
          </div>
          
          <h2 className="text-3xl font-bold text-stone-800 mb-4">
            Únete a la Familia Pequeños Tesoros
          </h2>
          <p className="text-lg text-stone-600 mb-8 max-w-2xl mx-auto">
            Recibe consejos de cuidado, ofertas especiales y novedades directamente en tu correo
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input 
              type="email" 
              placeholder="tu@email.com" 
              className="flex-1 rounded-full border-pink-200 focus:border-pink-400"
            />
            <Button className="baby-button whitespace-nowrap">
              Suscribirme
            </Button>
          </div>
          
          <p className="text-sm text-stone-500 mt-4">
            No spam, solo amor y cuidado para tu bebé 💕
          </p>
        </div>
      </section>

      <FloatingCart />
    </EcommerceTemplate>
  );
};