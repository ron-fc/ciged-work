// components/ui/LoadingSpinner.jsx
import React from "react";

const LoadingSpinner = ({
  size = "medium",
  text = "Cargando...",
  className = "",
}) => {
  // Tamaños predefinidos
  const sizeClasses = {
    small: "w-6 h-6",
    medium: "w-12 h-12",
    large: "w-16 h-16",
  };

  // Colores usando la paleta acordada
  const spinnerColor = "text-blue-500";

  return (
    <div
      className={`flex flex-col items-center justify-center p-6 ${className}`}
    >
      {/* Spinner animado */}
      <div
        className={`
          ${sizeClasses[size]} 
          ${spinnerColor}
          animate-spin rounded-full 
          border-4 border-solid border-current border-r-transparent
        `}
        role="status"
        aria-label="Cargando"
      >
        <span className="sr-only">{text}</span>
      </div>

      {/* Texto opcional */}
      {text && <p className="mt-3 text-gray-600 text-sm font-medium">{text}</p>}
    </div>
  );
};

// Variantes predefinidas para usar fácilmente
export const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50">
    <LoadingSpinner size="large" text="Cargando documentos..." />
  </div>
);

export const TableLoader = () => (
  <div className="py-8">
    <LoadingSpinner size="medium" text="Cargando tabla..." />
  </div>
);

export const ChartLoader = () => (
  <div className="py-12">
    <LoadingSpinner size="medium" text="Generando estadísticas..." />
  </div>
);

export default LoadingSpinner;
