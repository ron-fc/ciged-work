import React from "react";
import {
  validateChartData,
  hasEnoughDataForCharts,
} from "../../utils/dataValidators";

const StatisticsChart = ({
  statistics,
  documents = [],
  loading = false,
  chartType = "bar",
  onChartTypeChange,
  className = "",
}) => {
  const chartValidation = validateChartData(statistics);
  const hasEnoughData = hasEnoughDataForCharts(documents);

  const categoryColors = {
    Finanzas: "bg-blue-500",
    Marketing: "bg-blue-400",
    Operaciones: "bg-blue-300",
    "Recursos Humanos": "bg-blue-600",
  };

  const statusColors = {
    approved: "bg-green-500",
    pending: "bg-amber-500",
    rejected: "bg-red-500",
  };

  const Bar = ({ label, value, maxValue, color, percentage }) => (
    <div className="flex items-center space-x-3 mb-4">
      <div className="w-24 text-sm text-gray-600 font-medium truncate">
        {label}
      </div>
      <div className="flex-1">
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>
            {value} doc{value !== 1 ? "s" : ""}
          </span>
          <span>{percentage}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className={`h-3 rounded-full ${color} transition-all duration-500`}
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
      </div>
    </div>
  );

  const PieSegment = ({ label, value, color, percentage }) => (
    <div className="flex items-center space-x-3 mb-3">
      <div
        className="w-4 h-4 rounded-full"
        style={{ backgroundColor: color }}
      ></div>
      <div className="flex-1">
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-700 font-medium">{label}</span>
          <span className="text-xs text-gray-500">
            {value} ({percentage}%)
          </span>
        </div>
      </div>
    </div>
  );

  const renderBarChart = (data, colors) => (
    <div className="space-y-2">
      {data.map((item, index) => {
        const maxValue = Math.max(...data.map((d) => d.value));
        const percentage =
          maxValue > 0 ? Math.round((item.value / maxValue) * 100) : 0;

        return (
          <Bar
            key={index}
            label={item.name}
            value={item.value}
            maxValue={maxValue}
            color={colors[item.name] || "bg-blue-500"}
            percentage={percentage}
          />
        );
      })}
    </div>
  );

  const renderPieChart = (data, colors) => (
    <div className="space-y-1">
      {data.map((item, index) => {
        const total = data.reduce((sum, d) => sum + d.value, 0);
        const percentage =
          total > 0 ? Math.round((item.value / total) * 100) : 0;

        return (
          <PieSegment
            key={index}
            label={item.name}
            value={item.value}
            color={getComputedColor(item.name, colors)}
            percentage={percentage}
          />
        );
      })}
    </div>
  );

  const getComputedColor = (name, colorMap) => {
    const tailwindToHex = {
      "bg-blue-500": "#3B82F6",
      "bg-blue-400": "#60A5FA",
      "bg-blue-300": "#93C5FD",
      "bg-blue-600": "#1D4ED8",
      "bg-green-500": "#10B981",
      "bg-amber-500": "#F59E0B",
      "bg-red-500": "#EF4444",
    };
    return tailwindToHex[colorMap[name]] || "#6B7280";
  };

  if (loading) {
    return (
      <div
        className={`bg-white rounded-lg shadow-sm border border-gray-200 ${className}`}
      >
        <div className="p-6">
          <div className="animate-pulse">
            <div className="h-6 bg-gray-200 rounded w-1/3 mb-6"></div>
            <div className="space-y-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                  <div className="h-3 bg-gray-200 rounded w-full"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!hasEnoughData) {
    return (
      <div
        className={`bg-white rounded-lg shadow-sm border border-gray-200 ${className}`}
      >
        <div className="p-8 text-center">
          <div className="text-gray-400 text-6xl mb-4"></div>
          <h3 className="text-gray-600 font-medium text-lg mb-2">
            Datos insuficientes
          </h3>
          <p className="text-gray-500 text-sm mb-4">
            Se necesitan al menos 3 documentos para generar estadísticas.
          </p>
          <div className="text-xs text-gray-400">
            Actualmente: {documents.length} documento
            {documents.length !== 1 ? "s" : ""}
          </div>
        </div>
      </div>
    );
  }

  if (!chartValidation.isValid) {
    return (
      <div
        className={`bg-white rounded-lg shadow-sm border border-gray-200 ${className}`}
      >
        <div className="p-6">
          <div className="text-center text-gray-500">
            <div className="text-4xl mb-3"></div>
            <p>No se pueden generar estadísticas con los datos actuales.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`bg-white rounded-lg shadow-sm border border-gray-200 ${className}`}
    >
      <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              Estadísticas
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Resumen de documentos por categoría y estado
            </p>
          </div>

          {onChartTypeChange && (
            <select
              value={chartType}
              onChange={(e) => onChartTypeChange(e.target.value)}
              className="text-sm border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="bar">Barras</option>
              <option value="pie">Pastel</option>
            </select>
          )}
        </div>
      </div>

      <div className="p-6">
        {/* Resumen general */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="text-center p-3 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">
              {statistics.totalDocuments}
            </div>
            <div className="text-xs text-blue-500 font-medium">Total</div>
          </div>
          <div className="text-center p-3 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">
              {statistics.byStatus.find((s) => s.name === "approved")?.value ||
                0}
            </div>
            <div className="text-xs text-green-500 font-medium">Aprobados</div>
          </div>
          <div className="text-center p-3 bg-amber-50 rounded-lg">
            <div className="text-2xl font-bold text-amber-600">
              {statistics.byStatus.find((s) => s.name === "pending")?.value ||
                0}
            </div>
            <div className="text-xs text-amber-500 font-medium">Pendientes</div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center">
              <span className="w-3 h-3 bg-blue-500 rounded mr-2"></span>
              Por Categoría
            </h3>
            {chartType === "bar"
              ? renderBarChart(statistics.byCategory, categoryColors)
              : renderPieChart(statistics.byCategory, categoryColors)}
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center">
              <span className="w-3 h-3 bg-green-500 rounded mr-2"></span>
              Por Estado
            </h3>
            {chartType === "bar"
              ? renderBarChart(statistics.byStatus, statusColors)
              : renderPieChart(statistics.byStatus, statusColors)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatisticsChart;
