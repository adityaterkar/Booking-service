import { useState } from 'react'
import { Palette, Check } from 'lucide-react'
import { useTheme, THEMES } from '../context/ThemeContext'

const ThemeSwitcher = ({ scrolled }) => {
  const { theme, setTheme } = useTheme()
  const [open, setOpen] = useState(false)

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        aria-label="Change theme"
        className={`flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition-colors ${
          scrolled
            ? 'text-charcoal-700 hover:bg-stone-200'
            : 'text-ivory-100 hover:bg-ivory-100/10'
        }`}
      >
        <Palette className="w-4 h-4" />
        <span className="hidden lg:inline text-sm capitalize">{theme}</span>
      </button>

      {open && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setOpen(false)}
          ></div>

          <div className="absolute right-0 mt-2 w-56 rounded-2xl shadow-2xl border border-stone-300 bg-ivory-50 z-50 overflow-hidden animate-zoom-in">
            <div className="p-2">
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  onClick={() => { setTheme(t.id); setOpen(false) }}
                  className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-stone-200 transition-colors flex items-center gap-3 group"
                >
                  <div className="flex gap-1">
                    <span
                      className="w-3 h-3 rounded-full ring-1 ring-black/10"
                      style={{
                        backgroundColor:
                          t.id === 'petrol' ? '#164E52' :
                          t.id === 'dune'   ? '#8B5E2C' :
                          t.id === 'dusk'   ? '#3F2E5C' :
                                              '#0F6070',
                      }}
                    ></span>
                    <span
                      className="w-3 h-3 rounded-full ring-1 ring-black/10"
                      style={{
                        backgroundColor:
                          t.id === 'petrol' ? '#D47C5C' :
                          t.id === 'dune'   ? '#E57A3C' :
                          t.id === 'dusk'   ? '#F26D50' :
                                              '#FF7A50',
                      }}
                    ></span>
                    <span
                      className="w-3 h-3 rounded-full ring-1 ring-black/10"
                      style={{
                        backgroundColor:
                          t.id === 'petrol' ? '#F7F5EF' :
                          t.id === 'dune'   ? '#F9F3E8' :
                          t.id === 'dusk'   ? '#F6F1F9' :
                                              '#EAF5F9',
                      }}
                    ></span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-charcoal-700">{t.name}</p>
                    <p className="text-xs text-charcoal-500">{t.desc}</p>
                  </div>
                  {theme === t.id && <Check className="w-4 h-4 text-terra-500" />}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default ThemeSwitcher