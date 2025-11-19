// components/ui/ErrorMessage.jsx
import React from "react";

const ErrorMessage = ({
  title = "¡Ups! Algo salió mal",
  message,
  errors = [],
  type = "error",
  onRetry,
  className = "",
}) => {
  // Colores según el tipo de mensaje
  const typeConfig = {
    error: {
      bgColor: "bg-red-50",
      borderColor: "border-red-200",
      iconColor: "text-red-500",
      titleColor: "text-red-800",
      textColor: "text-red-700",
    },
    warning: {
      bgColor: "bg-amber-50",
      borderColor: "border-amber-200",
      iconColor: "text-amber-500",
      titleColor: "text-amber-800",
      textColor: "text-amber-700",
    },
    info: {
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      iconColor: "text-blue-500",
      titleColor: "text-blue-800",
      textColor: "text-blue-700",
    },
  };

  const config = typeConfig[type] || typeConfig.error;

  return (
    <div
      className={`
        ${config.bgColor} 
        ${config.borderColor}
        border rounded-lg p-4 
        shadow-sm
        ${className}
      `}
      role="alert"
      aria-live="polite"
    >
      <div className="flex items-start">
        {/* Icono */}
        <div
          className={`flex-shrink-0 ${config.iconColor} text-lg mr-3 mt-0.5`}
        >
          {type === "error" && "❌"}
          {type === "warning" && "⚠️"}
          {type === "info" && "ℹ️"}
        </div>

        {/* Contenido */}
        <div className="flex-1">
          {/* Título */}
          <h3 className={`text-sm font-semibold ${config.titleColor} mb-1`}>
            {title}
          </h3>

          {/* Mensaje principal */}
          {message && (
            <p className={`text-sm ${config.textColor} mb-2`}>{message}</p>
          )}

          {/* Lista de errores detallados */}
          {errors.length > 0 && (
            <ul
              className={`text-xs ${config.textColor} list-disc list-inside space-y-1 mb-3`}
            >
              {errors.map((error, index) => (
                <li key={index}>{error}</li>
              ))}
            </ul>
          )}

          {/* Botón de reintentar */}
          {onRetry && (
            <button
              onClick={onRetry}
              className={`
                ${type === "error" ? "bg-red-600 hover:bg-red-700" : ""}
                ${type === "warning" ? "bg-amber-600 hover:bg-amber-700" : ""}
                ${type === "info" ? "bg-blue-600 hover:bg-blue-700" : ""}
                text-white px-4 py-2 rounded-md 
                text-sm font-medium 
                transition-colors duration-200
                focus:outline-none focus:ring-2 focus:ring-offset-2
                ${type === "error" ? "focus:ring-red-500" : ""}
                ${type === "warning" ? "focus:ring-amber-500" : ""}
                ${type === "info" ? "focus:ring-blue-500" : ""}
              `}
            >
              Reintentar
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// Variantes predefinidas para uso común
export const DataLoadError = ({ onRetry }) => (
  <ErrorMessage
    title="Error al cargar los datos"
    message="No pudimos cargar los documentos. Por favor, intenta nuevamente."
    type="error"
    onRetry={onRetry}
  />
);

export const ValidationError = ({ errors, onRetry }) => (
  <ErrorMessage
    title="Problemas con los datos"
    message="Encontramos algunos errores en la información:"
    errors={errors}
    type="warning"
    onRetry={onRetry}
  />
);

export const NoDataMessage = ({
  message = "No hay datos disponibles para mostrar.",
}) => <ErrorMessage title="Sin datos" message={message} type="info" />;

export const ChartDataError = ({ onRetry }) => (
  <ErrorMessage
    title="No hay suficientes datos para el gráfico"
    message="Se necesitan al menos 3 documentos válidos para generar estadísticas."
    type="info"
    onRetry={onRetry}
  />
);

export default ErrorMessage;
