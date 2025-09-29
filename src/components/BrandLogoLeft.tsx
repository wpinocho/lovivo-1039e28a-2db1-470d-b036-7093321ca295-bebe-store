import { useSettings } from '@/contexts/SettingsContext'
import { getLogoUrl } from '@/lib/logo-utils'

export const BrandLogoLeft = () => {
  const { logos } = useSettings()

  if (!logos) {
    return (
      <div className="flex items-center ml-2">
        <div className="w-8 h-8 bg-gradient-to-br from-baby-pink-400 to-baby-pink-500 rounded-full flex items-center justify-center mr-2">
          <span className="text-white font-bold text-sm">PT</span>
        </div>
        <h1 className="text-xl font-bold baby-text-gradient">Pequeños Tesoros</h1>
      </div>
    )
  }

  const mainLogoUrl = getLogoUrl(logos, 'main_logo')

  if (!mainLogoUrl) {
    return (
      <div className="flex items-center ml-2">
        <div className="w-8 h-8 bg-gradient-to-br from-baby-pink-400 to-baby-pink-500 rounded-full flex items-center justify-center mr-2">
          <span className="text-white font-bold text-sm">PT</span>
        </div>
        <h1 className="text-xl font-bold baby-text-gradient">Pequeños Tesoros</h1>
      </div>
    )
  }

  return (
    <a href="/" aria-label="Home" className="ml-2">
      <img 
        src={mainLogoUrl} 
        alt="Pequeños Tesoros - Tienda para bebés"
        className="h-8 w-auto object-contain" 
      />
    </a>
  )
}