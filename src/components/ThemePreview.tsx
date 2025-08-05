import type { ITheme } from "../types/theme";

interface ThemePreviewProps {
  selectedTheme: ITheme;
}

export const ThemePreview = ({ selectedTheme }: ThemePreviewProps) => {
  return (
    <section className="mt-8 space-y-4">
      <div className="p-6 space-y-4 rounded-lg border-2 border-primary bg-background">
        <h3 className="text-xl font-bold text-text">Título de ejemplo</h3>
        
        <p className="text-sm text-text leading-relaxed">
          Este es un ejemplo de texto que muestra cómo se ve el tema 
          <strong className="mx-1 text-primary">{selectedTheme.name}</strong>
          seleccionado. Puedes cambiar el tema haciendo clic en los 
          botones de arriba.
        </p>

        <div className="flex gap-3 pt-2">
          <button className="
            bg-primary text-background 
            hover:opacity-90 
            transition-all duration-200
            px-4 py-2 rounded-md 
            font-medium
            focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
          ">
            Botón Primario
          </button>
          
          <button className="
            border-2 border-secondary text-text 
            hover:bg-secondary hover:text-background 
            transition-all duration-200
            px-4 py-2 rounded-md 
            font-medium
            focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2
          ">
            Botón Secundario
          </button>
        </div>
      </div>
    </section>
  );
};