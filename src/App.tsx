import { useTheme } from './hooks/useTheme';

import { THEMES } from './constants/themes';
import ThemeSelector from './components/ThemeSelector';
import { ThemePreview } from './components/ThemePreview';

function App() {
  const { themeSelected, setThemeSelected } = useTheme(THEMES[0]);

  return (
    <main className="container mx-auto my-10 px-4 max-w-4xl">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-3 text-text">
          Cambia el tema
        </h1>
        <p className="text-text/80 leading-relaxed">
          Cambia el tema de la aplicación haciendo clic en los botones 
          de abajo para ver cómo se adapta la interfaz.
        </p>
      </header>

      <ThemeSelector
        themes={THEMES}
        selectedTheme={themeSelected}
        onThemeChange={setThemeSelected}
      />

      <div className="mt-6">
        <h2 className="text-xl font-semibold text-text">
          Tema seleccionado: 
          <span className="ml-2 text-primary font-bold">
            {themeSelected.name}
          </span>
        </h2>
      </div>

      <ThemePreview selectedTheme={themeSelected} />
    </main>
  );
}

export default App;