// services/documentService.js
import axios from 'axios';

// Crear instancia de axios con configuración base
const apiClient = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com', // API simulada
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  }
});

// Simulamos datos de documentos más realistas
const mockDocuments = [
  {
    id: 1,
    title: 'Reporte Financiero Q1 2024',
    category: 'Finanzas',
    uploadDate: '2024-01-15',
    status: 'approved',
    fileSize: '2.5 MB',
    author: 'Juan Pérez'
  },
  {
    id: 2,
    title: 'Estrategia Marketing Digital',
    category: 'Marketing',
    uploadDate: '2024-01-14',
    status: 'pending',
    fileSize: '1.8 MB',
    author: 'María García'
  },
  {
    id: 3,
    title: 'Manual de Procedimientos Operativos',
    category: 'Operaciones',
    uploadDate: '2024-01-13',
    status: 'approved',
    fileSize: '3.2 MB',
    author: 'Carlos López'
  },
  {
    id: 4,
    title: 'Nómina Enero 2024',
    category: 'Recursos Humanos',
    uploadDate: '2024-01-12',
    status: 'approved',
    fileSize: '1.2 MB',
    author: 'Ana Rodríguez'
  },
  {
    id: 5,
    title: 'Presupuesto Proyecto X',
    category: 'Finanzas',
    uploadDate: '2024-01-11',
    status: 'rejected',
    fileSize: '4.1 MB',
    author: 'Pedro Martínez'
  },
  {
    id: 6,
    title: 'Análisis Competencia',
    category: 'Marketing',
    uploadDate: '2024-01-10',
    status: 'pending',
    fileSize: '2.7 MB',
    author: 'Laura Sánchez'
  }
];

// Servicios para documentos
export const documentService = {
  // Obtener todos los documentos
  getDocuments: async () => {
    try {
      // Simulamos delay de red
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Simulamos respuesta exitosa 90% del tiempo
      if (Math.random() > 0.1) {
        return {
          data: mockDocuments,
          status: 200
        };
      } else {
        // Simulamos error 10% del tiempo
        throw new Error('Error de conexión con el servidor');
      }
    } catch (error) {
      throw new Error(error.message || 'Error al cargar los documentos');
    }
  },

  // Crear nuevo documento
  createDocument: async (documentData) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const newDocument = {
        ...documentData,
        id: Math.max(...mockDocuments.map(d => d.id)) + 1,
        uploadDate: new Date().toISOString().split('T')[0]
      };
      
      mockDocuments.push(newDocument);
      
      return {
        data: newDocument,
        status: 201
      };
    } catch (error) {
      throw new Error('Error al crear el documento');
    }
  },

  // Actualizar documento existente
  updateDocument: async (id, documentData) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const index = mockDocuments.findIndex(doc => doc.id === id);
      if (index === -1) {
        throw new Error('Documento no encontrado');
      }
      
      mockDocuments[index] = { ...mockDocuments[index], ...documentData };
      
      return {
        data: mockDocuments[index],
        status: 200
      };
    } catch (error) {
      throw new Error('Error al actualizar el documento');
    }
  },

  // Eliminar documento
  deleteDocument: async (id) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const index = mockDocuments.findIndex(doc => doc.id === id);
      if (index === -1) {
        throw new Error('Documento no encontrado');
      }
      
      mockDocuments.splice(index, 1);
      
      return {
        message: 'Documento eliminado correctamente',
        status: 200
      };
    } catch (error) {
      throw new Error('Error al eliminar el documento');
    }
  }
};

export default documentService;