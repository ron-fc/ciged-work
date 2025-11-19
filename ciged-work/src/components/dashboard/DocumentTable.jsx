// components/dashboard/DocumentTable.jsx
import React from "react";

const DocumentTable = ({
  documents = [],
  loading = false,
  onDocumentClick,
  className = "",
}) => {
  // Función para formatear fecha
  const formatDate = (dateString) => {
    const options = {
      year: "numeric",
      month: "short",
      day: "numeric",
    };
    return new Date(dateString).toLocaleDateString("es-ES", options);
  };

  // Función para obtener estilos del estado
  const getStatusStyles = (status) => {
    const styles = {
      approved: "bg-green-100 text-green-800 border-green-200",
      pending: "bg-amber-100 text-amber-800 border-amber-200",
      rejected: "bg-red-100 text-red-800 border-red-200",
    };
    return styles[status] || "bg-gray-100 text-gray-800 border-gray-200";
  };

  // Función para obtener icono de categoría
  const getCategoryIcon = (category) => {
    const icons = {
      Finanzas: "💰",
      Marketing: "📊",
      Operaciones: "⚙️",
      "Recursos Humanos": "👥",
    };
    return icons[category] || "📄";
  };

  if (loading) {
    return (
      <div
        className={`bg-white rounded-lg shadow-sm border border-gray-200 ${className}`}
      >
        <div className="p-6">
          <div className="animate-pulse">
            <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-4 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!documents || documents.length === 0) {
    return (
      <div
        className={`bg-white rounded-lg shadow-sm border border-gray-200 ${className}`}
      >
        <div className="p-8 text-center">
          <div className="text-gray-400 text-6xl mb-4">📂</div>
          <h3 className="text-gray-600 font-medium text-lg mb-2">
            No hay documentos
          </h3>
          <p className="text-gray-500 text-sm">
            No se encontraron documentos para mostrar.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden ${className}`}
    >
      {/* Header de la tabla */}
      <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
        <h2 className="text-lg font-semibold text-gray-800">
          Documentos ({documents.length})
        </h2>
        <p className="text-sm text-gray-600 mt-1">
          Lista de todos los documentos del sistema
        </p>
      </div>

      {/* Tabla responsive */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Documento
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Categoría
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Estado
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Fecha
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Tamaño
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {documents.map((document) => (
              <tr
                key={document.id}
                onClick={() => onDocumentClick && onDocumentClick(document)}
                className={`
                  hover:bg-gray-50 transition-colors duration-150
                  ${onDocumentClick ? "cursor-pointer" : ""}
                `}
              >
                {/* Columna Documento */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 font-semibold text-sm">
                      {getCategoryIcon(document.category)}
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">
                        {document.title}
                      </div>
                      <div className="text-sm text-gray-500">
                        {document.author}
                      </div>
                    </div>
                  </div>
                </td>

                {/* Columna Categoría */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900 font-medium">
                    {document.category}
                  </div>
                </td>

                {/* Columna Estado */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`
                    inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border
                    ${getStatusStyles(document.status)}
                  `}
                  >
                    {document.status === "approved" && "✅ Aprobado"}
                    {document.status === "pending" && "⏳ Pendiente"}
                    {document.status === "rejected" && "❌ Rechazado"}
                  </span>
                </td>

                {/* Columna Fecha */}
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {formatDate(document.uploadDate)}
                </td>

                {/* Columna Tamaño */}
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {document.fileSize}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer de la tabla */}
      <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
        <p className="text-sm text-gray-600">
          Mostrando <span className="font-medium">{documents.length}</span>{" "}
          documentos
        </p>
      </div>
    </div>
  );
};

export default DocumentTable;
