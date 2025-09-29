import { ReactNode } from 'react'
import { PageTemplate } from './PageTemplate'
import { BrandLogoLeft } from '@/components/BrandLogoLeft'
import { SocialLinks } from '@/components/SocialLinks'
import { FloatingCart } from '@/components/FloatingCart'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { ShoppingCart, Heart, Shield, Truck, Phone, Mail } from 'lucide-react'
import { useCartUI } from '@/components/CartProvider'
import { useCart } from '@/contexts/CartContext'

/**
 * EDITABLE TEMPLATE - EcommerceTemplate
 * 
 * Template específico para tienda de bebés con diseño cálido y confiable
 */

interface EcommerceTemplateProps {
  children: ReactNode
  pageTitle?: string
  showCart?: boolean
  className?: string
  headerClassName?: string
  footerClassName?: string
  layout?: 'default' | 'full-width' | 'centered'
}

export const EcommerceTemplate = ({
  children,
  pageTitle,
  showCart = true,
  className,
  headerClassName,
  footerClassName,
  layout = 'default'
}: EcommerceTemplateProps) => {
  const { openCart } = useCartUI()
  const { getTotalItems } = useCart()
  const totalItems = getTotalItems()

  const header = (
    <div className={`py-4 bg-white/95 backdrop-blur-sm border-b border-pink-100 sticky top-0 z-50 ${headerClassName}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/">
              <BrandLogoLeft />
            </Link>
          </div>

          {/* Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <nav className="flex space-x-6">
              <Link 
                to="/" 
                className="text-stone-600 hover:text-baby-pink-600 transition-colors font-medium"
              >
                Inicio
              </Link>
              <Link 
                to="/blog" 
                className="text-stone-600 hover:text-baby-pink-600 transition-colors font-medium"
              >
                Blog
              </Link>
              <div className="flex items-center space-x-1 text-stone-600">
                <Phone className="h-4 w-4" />
                <span className="text-sm">55-1234-5678</span>
              </div>
            </nav>
          </div>

          {/* Cart */}
          {showCart && (
            <Button
              variant="ghost"
              size="icon"
              onClick={openCart}
              className="relative hover:bg-baby-pink-50 hover:text-baby-pink-600 transition-colors"
            >
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-gradient-to-r from-baby-pink-500 to-baby-pink-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-lg animate-pulse-soft">
                  {totalItems > 99 ? '99+' : totalItems}
                </span>
              )}
            </Button>
          )}
        </div>

        {/* Page Title */}
        {pageTitle && (
          <div className="mt-6">
            <h1 className="text-3xl font-bold text-stone-800">
              {pageTitle}
            </h1>
          </div>
        )}
      </div>
    </div>
  )

  const footer = (
    <div className={`bg-gradient-to-br from-stone-800 to-stone-900 text-white py-16 ${footerClassName}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-baby-pink-400 to-baby-pink-500 rounded-full flex items-center justify-center mr-3">
                <Heart className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-xl font-bold">Pequeños Tesoros</h3>
            </div>
            <p className="text-stone-300 mb-6 leading-relaxed">
              Tu tienda de confianza para todo lo que tu bebé necesita. Productos seguros, 
              calidad garantizada y el amor que se merecen los más pequeños de la casa.
            </p>
            
            {/* Trust badges */}
            <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex items-center space-x-2 text-stone-300">
                <Shield className="h-4 w-4 text-baby-pink-400" />
                <span className="text-sm">Productos Certificados</span>
              </div>
              <div className="flex items-center space-x-2 text-stone-300">
                <Truck className="h-4 w-4 text-baby-pink-400" />
                <span className="text-sm">Envío Seguro</span>
              </div>
              <div className="flex items-center space-x-2 text-stone-300">
                <Heart className="h-4 w-4 text-baby-pink-400" />
                <span className="text-sm">Garantía de Calidad</span>
              </div>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold mb-4 text-white">Enlaces</h3>
            <div className="space-y-2">
              <Link 
                to="/" 
                className="block text-stone-300 hover:text-baby-pink-400 transition-colors"
              >
                Inicio
              </Link>
              <Link 
                to="/blog" 
                className="block text-stone-300 hover:text-baby-pink-400 transition-colors"
              >
                Blog
              </Link>
              <a 
                href="#" 
                className="block text-stone-300 hover:text-baby-pink-400 transition-colors"
              >
                Política de Privacidad
              </a>
              <a 
                href="#" 
                className="block text-stone-300 hover:text-baby-pink-400 transition-colors"
              >
                Términos y Condiciones
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4 text-white">Contacto</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-stone-300">
                <Phone className="h-4 w-4 text-baby-pink-400" />
                <span className="text-sm">55-1234-5678</span>
              </div>
              <div className="flex items-center space-x-2 text-stone-300">
                <Mail className="h-4 w-4 text-baby-pink-400" />
                <span className="text-sm">hola@pequenostesoros.mx</span>
              </div>
              <div className="text-stone-300 text-sm">
                <p>Lunes a Viernes: 9:00 - 18:00</p>
                <p>Sábados: 9:00 - 14:00</p>
              </div>
            </div>
            
            {/* Social Links */}
            <div className="mt-6">
              <h4 className="font-medium mb-3 text-white">Síguenos</h4>
              <SocialLinks />
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-stone-700 text-center">
          <p className="text-stone-400 text-sm">
            &copy; 2024 Pequeños Tesoros. Todos los derechos reservados. 
            <span className="mx-2">•</span>
            Hecho con 💕 para las familias mexicanas
          </p>
        </div>
      </div>
    </div>
  )

  return (
    <>
      <PageTemplate 
        header={header}
        footer={footer}
        className={className}
        layout={layout}
      >
        {children}
      </PageTemplate>
      
      {showCart && <FloatingCart />}
    </>
  )
}