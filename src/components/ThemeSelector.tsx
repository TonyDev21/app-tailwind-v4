import type { ITheme } from "../types/theme"

interface ThemeSelectorProps{
    themes: ITheme[];
    selectedTheme: ITheme;
    onThemeChange: (theme: ITheme) => void;
}

const ThemeSelector = ({themes, selectedTheme, onThemeChange}: ThemeSelectorProps) => {
  return (
   <div className="flex gap-4 items-center mt-6">
      {themes.map((theme) => (
          <button
            key={theme.value}
            className={`
              w-12 h-12 border-2 rounded-lg 
              grid place-items-center 
              cursor-pointer 
              hover:scale-105 
              transition-all duration-200 ease-in-out
              focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
              ${selectedTheme.value === theme.value ? 'border-text' : 'border-slate-300'}
            `}
            onClick={() => onThemeChange(theme)}
            aria-label={`Seleccionar tema ${theme.name}`}
          >
            <span
              className="w-6 h-6 rounded-full border border-slate-300/40"
              style={{ backgroundColor: theme.color }}
            />
          </button>
      ))}
    </div>
  )
}

export default ThemeSelector
