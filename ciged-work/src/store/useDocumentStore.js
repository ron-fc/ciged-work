// store/useDocumentStore.js
import { create } from 'zustand';

const useDocumentStore = create((set, get) => ({
  // Estado inicial
  documents: [],
  statistics: null,
  loading: false,
  error: null,

  // Acción para obtener documentos
  fetchDocuments: async () => {
    set({ loading: true, error: null });
    
    try {
      // Aquí llamaremos al servicio de API después
      const documents = await Promise.resolve([
        {
          id: 1,
          title: 'Reporte Financiero Q1',
          category: 'Finanzas',
          uploadDate: '2024-01-15',
          status: 'approved',
          fileSize: '2.5 MB',
          author: 'Juan Pérez'
        },
        {
          id: 2,
          title: 'Presentación Marketing',
          category: 'Marketing',
          uploadDate: '2024-01-14',
          status: 'pending',
          fileSize: '1.8 MB',
          author: 'María García'
        },
        {
          id: 3,
          title: 'Manual de Procedimientos',
          category: 'Operaciones',
          uploadDate: '2024-01-13',
          status: 'approved',
          fileSize: '3.2 MB',
          author: 'Carlos López'
        }
      ]);
      
      set({ 
        documents, 
        loading: false 
      });
      
      // Calcular estadísticas automáticamente
      get().calculateStatistics();
      
    } catch (error) {
      set({ 
        error: 'Error al cargar los documentos', 
        loading: false 
      });
    }
  },

  // Calcular estadísticas para el gráfico
  calculateStatistics: () => {
    const { documents } = get();
    
    if (!documents || documents.length === 0) {
      set({ statistics: null });
      return;
    }

    // Estadísticas por categoría
    const statsByCategory = documents.reduce((acc, doc) => {
      acc[doc.category] = (acc[doc.category] || 0) + 1;
      return acc;
    }, {});

    // Estadísticas por estado
    const statsByStatus = documents.reduce((acc, doc) => {
      acc[doc.status] = (acc[doc.status] || 0) + 1;
      return acc;
    }, {});

    // Formatear para el gráfico
    const categoryData = Object.entries(statsByCategory).map(([name, value]) => ({
      name,
      value,
      color: getCategoryColor(name)
    }));

    const statusData = Object.entries(statsByStatus).map(([name, value]) => ({
      name,
      value,
      color: getStatusColor(name)
    }));

    set({
      statistics: {
        byCategory: categoryData,
        byStatus: statusData,
        totalDocuments: documents.length
      }
    });
  },

  // Acción para agregar nuevo documento
  addDocument: (newDocument) => {
    const { documents } = get();
    const updatedDocuments = [
      ...documents,
      {
        ...newDocument,
        id: Math.max(...documents.map(d => d.id)) + 1,
        uploadDate: new Date().toISOString().split('T')[0]
      }
    ];
    
    set({ documents: updatedDocuments });
    get().calculateStatistics();
  },

  clearError: () => set({ error: null })
}));


const getCategoryColor = (category) => {
  const colors = {
    'Finanzas': '#3B82F6', // blue-500
    'Marketing': '#60A5FA', // blue-400
    'Operaciones': '#93C5FD', // blue-300
    'Recursos Humanos': '#1D4ED8' // blue-700
  };
  return colors[category] || '#6B7280'; // gray-500
};

const getStatusColor = (status) => {
  const colors = {
    'approved': '#10B981', // green-500
    'pending': '#F59E0B', // amber-500
    'rejected': '#EF4444' // red-500
  };
  return colors[status] || '#6B7280'; // gray-500
};

export default useDocumentStore;