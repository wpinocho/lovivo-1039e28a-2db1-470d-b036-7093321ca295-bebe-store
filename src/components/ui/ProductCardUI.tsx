import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"
import { Heart, ShoppingCart } from "lucide-react"
import { HeadlessProductCard } from "@/components/headless/HeadlessProductCard"
import type { Product } from "@/lib/supabase"

/**
 * EDITABLE UI COMPONENT - ProductCardUI
 * 
 * Tarjeta de producto con diseño específico para tienda de bebés
 */

interface ProductCardUIProps {
  product: Product
}

export const ProductCardUI = ({ product }: ProductCardUIProps) => {
  return (
    <HeadlessProductCard product={product}>
      {(logic) => (
        <Card className="baby-card border-0 overflow-hidden group hover:shadow-xl hover:shadow-pink-200/30 transition-all duration-300 hover:-translate-y-1">
          <CardContent className="p-0">
            <Link to={`/products/${logic.product.slug}`} className="block">
              <div className="aspect-square bg-gradient-to-br from-pink-50 to-blue-50 overflow-hidden relative">
                {(logic.matchingVariant?.image || (logic.product.images && logic.product.images.length > 0)) ? (
                  <img
                    src={(logic.matchingVariant?.image as any) || logic.product.images![0]}
                    alt={logic.product.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-stone-400 bg-gradient-to-br from-pink-50 to-blue-50">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-baby-pink-200 rounded-full flex items-center justify-center mx-auto mb-3">
                        <Heart className="h-8 w-8 text-baby-pink-500" />
                      </div>
                      <span className="text-sm">Imagen próximamente</span>
                    </div>
                  </div>
                )}

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                  {logic.discountPercentage && (
                    <span className="bg-gradient-to-r from-red-400 to-red-500 text-white text-xs px-3 py-1 rounded-full font-bold shadow-lg animate-pulse-soft">
                      -{logic.discountPercentage}% OFF
                    </span>
                  )}
                  {logic.product.featured && (
                    <span className="bg-gradient-to-r from-baby-yellow-400 to-baby-yellow-500 text-white text-xs px-3 py-1 rounded-full font-medium shadow-lg">
                      ⭐ Destacado
                    </span>
                  )}
                  {!logic.inStock && (
                    <span className="bg-stone-600 text-white text-xs px-3 py-1 rounded-full font-medium shadow-lg">
                      Agotado
                    </span>
                  )}
                </div>

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </Link>

            <div className="p-4">
              <Link to={`/products/${logic.product.slug}`}>
                <h3 className="text-stone-800 font-semibold text-base mb-2 line-clamp-2 group-hover:text-baby-pink-600 transition-colors leading-tight">
                  {logic.product.title}
                </h3>
                {logic.product.description && (
                  <p className="text-stone-500 text-sm mb-3 line-clamp-2 leading-relaxed">
                    {logic.product.description.replace(/<[^>]*>/g, '')}
                  </p>
                )}
              </Link>

              {logic.hasVariants && logic.options && (
                <div className="mb-4 space-y-3">
                  {logic.options.map((opt) => (
                    <div key={opt.id}>
                      <div className="text-xs font-semibold text-stone-700 mb-2">{opt.name}</div>
                      <div className="flex flex-wrap gap-2">
                        {opt.values.filter(val => logic.isOptionValueAvailable(opt.name, val)).map((val) => {
                          const isSelected = logic.selected[opt.name] === val
                          const swatch = opt.name.toLowerCase() === 'color' ? opt.swatches?.[val] : undefined

                          if (swatch) {
                            return (
                              <button
                                key={val}
                                type="button"
                                onClick={() => logic.handleOptionChange(opt.name, val)}
                                title={`${opt.name}: ${val}`}
                                className={`h-7 w-7 rounded-full border-2 transition-all duration-200 ${
                                  isSelected 
                                    ? 'border-baby-pink-500 shadow-lg shadow-pink-200/50 scale-110' 
                                    : 'border-stone-300 hover:border-baby-pink-400'
                                } ${logic.selected[opt.name] && !isSelected ? 'opacity-40' : ''}`}
                                style={{ 
                                  backgroundColor: swatch
                                }}
                                aria-label={`${opt.name}: ${val}`}
                              />
                            )
                          }

                          return (
                            <button
                              key={val}
                              type="button"
                              onClick={() => logic.handleOptionChange(opt.name, val)}
                              className={`border-2 rounded-full px-3 py-1 text-xs font-medium transition-all duration-200 ${
                                isSelected 
                                  ? 'border-baby-pink-500 bg-baby-pink-500 text-white shadow-lg shadow-pink-200/50' 
                                  : logic.selected[opt.name] && !isSelected
                                    ? 'border-stone-300 bg-white text-stone-500 opacity-40'
                                    : 'border-stone-300 bg-white text-stone-700 hover:border-baby-pink-400 hover:text-baby-pink-600'
                              }`}
                              aria-pressed={isSelected}
                              aria-label={`${opt.name}: ${val}`}
                              title={`${opt.name}: ${val}`}
                            >
                              {val}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-baby-pink-600 font-bold text-lg">
                    {logic.formatMoney(logic.currentPrice)}
                  </span>
                  {logic.currentCompareAt && logic.currentCompareAt > logic.currentPrice && (
                    <span className="text-stone-400 text-sm line-through">
                      {logic.formatMoney(logic.currentCompareAt)}
                    </span>
                  )}
                </div>
                <Button
                  size="sm"
                  onClick={() => {
                    logic.onAddToCartSuccess()
                    logic.handleAddToCart()
                  }}
                  disabled={!logic.canAddToCart}
                  className={`${
                    logic.inStock 
                      ? 'baby-button text-sm px-4 py-2' 
                      : 'bg-stone-400 text-white cursor-not-allowed'
                  } transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {logic.inStock ? (
                    <>
                      <ShoppingCart className="h-4 w-4 mr-1" />
                      Agregar
                    </>
                  ) : (
                    'Agotado'
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </HeadlessProductCard>
  )
}