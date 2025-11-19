// components/dashboard/Dashboard.jsx
import React, { useEffect, useState } from "react";
import useDocumentStore from "../../store/useDocumentStore";
import documentService from "../../services/documentService";
import { validateDocumentsArray } from "../../utils/dataValidators";
import DocumentTable from "./DocumentTable";
import StatisticsChart from "./StatisticsChart";
import { PageLoader, TableLoader, ChartLoader } from "../ui/LoadingSpinner";
import {
  DataLoadError,
  ValidationError,
  ChartDataError,
} from "../ui/ErrorMessage";

const Dashboard = () => {
  // Estado local del componente
  const [chartType, setChartType] = useState("bar");
  const [localValidation, setLocalValidation] = useState(null);

  // Store global de documentos
  const { documents, statistics, loading, error, fetchDocuments, clearError } =
    useDocumentStore();

  // Efecto para cargar documentos al montar el componente
  useEffect(() => {
    const loadData = async () => {
      try {
        // Usamos el servicio para obtener los documentos
        const response = await documentService.getDocuments();

        // Validamos los datos recibidos
        const validation = validateDocumentsArray(response.data);
        setLocalValidation(validation);

        // Si hay documentos válidos, los pasamos al store
        if (validation.validDocuments.length > 0) {
          // Actualizamos el store con los documentos válidos
          // Nota: En una implementación real, el store manejaría esto
          // Por ahora simulamos la actualización
          await fetchDocuments();
        }
      } catch (err) {
        console.error("Error loading documents:", err);
      }
    };

    loadData();
  }, [fetchDocuments]);

  // Manejar reintento de carga
  const handleRetry = () => {
    clearError();
    fetchDocuments();
  };

  // Manejar clic en documento
  const handleDocumentClick = (document) => {
    console.log("Documento seleccionado:", document);
    // Aquí podrías implementar navegación o modal de detalles
  };

  // Manejar cambio de tipo de gráfico
  const handleChartTypeChange = (type) => {
    setChartType(type);
  };

  // Estado de carga inicial
  if (loading && documents.length === 0) {
    return <PageLoader />;
  }

  // Error de carga inicial
  if (error && documents.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <DataLoadError onRetry={handleRetry} />
      </div>
    );
  }

  // Validación fallida de datos
  if (
    localValidation &&
    !localValidation.isValid &&
    localValidation.validCount === 0
  ) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <ValidationError
          errors={localValidation.errors}
          onRetry={handleRetry}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header del Dashboard */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Dashboard de Documentos
          </h1>
          <p className="text-gray-600 mt-2">
            Gestiona y visualiza todos los documentos del sistema
          </p>
        </div>

        {/* Alertas globales */}
        {error && (
          <div className="mb-6">
            <DataLoadError onRetry={handleRetry} />
          </div>
        )}

        {localValidation &&
          !localValidation.isValid &&
          localValidation.validCount > 0 && (
            <div className="mb-6">
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <p className="text-amber-800 text-sm">
                  Se cargaron {localValidation.validCount} de{" "}
                  {localValidation.totalDocuments} documentos. Algunos datos
                  pueden estar incompletos.
                </p>
              </div>
            </div>
          )}

        {/* Grid principal responsivo */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Columna izquierda - Tabla de documentos (2/3 en desktop) */}
          <div className="lg:col-span-2">
            {loading ? (
              <TableLoader />
            ) : (
              <DocumentTable
                documents={documents}
                onDocumentClick={handleDocumentClick}
                className="h-full"
              />
            )}
          </div>

          {/* Columna derecha - Gráficos (1/3 en desktop) */}
          <div className="lg:col-span-1">
            {loading ? (
              <ChartLoader />
            ) : (
              <StatisticsChart
                statistics={statistics}
                documents={documents}
                chartType={chartType}
                onChartTypeChange={handleChartTypeChange}
                className="h-full"
              />
            )}
          </div>
        </div>

        {/* Métricas rápidas en mobile */}
        <div className="mt-6 grid grid-cols-2 gap-4 lg:hidden">
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 text-center">
            <div className="text-2xl font-bold text-blue-600">
              {documents.length}
            </div>
            <div className="text-xs text-gray-500">Documentos</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 text-center">
            <div className="text-2xl font-bold text-green-600">
              {statistics?.byStatus?.find((s) => s.name === "approved")
                ?.value || 0}
            </div>
            <div className="text-xs text-gray-500">Aprobados</div>
          </div>
        </div>

        {/* Footer informativo */}
        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm">
            Última actualización: {new Date().toLocaleDateString("es-ES")}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
