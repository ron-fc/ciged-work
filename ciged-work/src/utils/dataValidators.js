// utils/dataValidators.js

// Validar un documento individual
export const validateDocument = (doc) => {
  const errors = [];

  // Validar ID
  if (!doc.id && doc.id !== 0) {
    errors.push('ID es requerido');
  } else if (typeof doc.id !== 'number' && typeof doc.id !== 'string') {
    errors.push('ID debe ser número o string');
  }

  // Validar título
  if (!doc.title || typeof doc.title !== 'string') {
    errors.push('Título es requerido y debe ser texto');
  } else if (doc.title.trim().length === 0) {
    errors.push('Título no puede estar vacío');
  } else if (doc.title.length > 100) {
    errors.push('Título no puede exceder 100 caracteres');
  }

  // Validar categoría
  const validCategories = ['Finanzas', 'Marketing', 'Operaciones', 'Recursos Humanos'];
  if (!doc.category || typeof doc.category !== 'string') {
    errors.push('Categoría es requerida');
  } else if (!validCategories.includes(doc.category)) {
    errors.push(`Categoría debe ser una de: ${validCategories.join(', ')}`);
  }

  // Validar fecha
  if (!doc.uploadDate) {
    errors.push('Fecha de subida es requerida');
  } else if (!isValidDate(doc.uploadDate)) {
    errors.push('Fecha de subida debe ser una fecha válida');
  }

  // Validar estado
  const validStatus = ['pending', 'approved', 'rejected'];
  if (!doc.status || typeof doc.status !== 'string') {
    errors.push('Estado es requerido');
  } else if (!validStatus.includes(doc.status)) {
    errors.push(`Estado debe ser uno de: ${validStatus.join(', ')}`);
  }

  // Validar tamaño de archivo
  if (!doc.fileSize || typeof doc.fileSize !== 'string') {
    errors.push('Tamaño de archivo es requerido');
  } else if (!isValidFileSize(doc.fileSize)) {
    errors.push('Formato de tamaño de archivo inválido (ej: "2.5 MB")');
  }

  // Validar autor
  if (!doc.author || typeof doc.author !== 'string') {
    errors.push('Autor es requerido');
  } else if (doc.author.trim().length === 0) {
    errors.push('Autor no puede estar vacío');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

// Validar array completo de documentos
export const validateDocumentsArray = (documents) => {
  if (!Array.isArray(documents)) {
    return {
      isValid: false,
      errors: ['Los documentos deben ser un array'],
      validDocuments: []
    };
  }

  const validationResults = documents.map(validateDocument);
  const validDocuments = [];
  const allErrors = [];

  validationResults.forEach((result, index) => {
    if (result.isValid) {
      validDocuments.push(documents[index]);
    } else {
      allErrors.push(`Documento ${index + 1}: ${result.errors.join(', ')}`);
    }
  });

  return {
    isValid: allErrors.length === 0,
    errors: allErrors,
    validDocuments,
    totalDocuments: documents.length,
    validCount: validDocuments.length,
    invalidCount: allErrors.length
  };
};

// Validar datos para gráficos
export const validateChartData = (statistics) => {
  const errors = [];

  if (!statistics) {
    errors.push('No hay estadísticas disponibles');
    return { isValid: false, errors };
  }

  // Validar estadísticas por categoría
  if (!statistics.byCategory || !Array.isArray(statistics.byCategory)) {
    errors.push('Estadísticas por categoría no válidas');
  } else {
    statistics.byCategory.forEach((item, index) => {
      if (!item.name || typeof item.name !== 'string') {
        errors.push(`Categoría ${index + 1}: nombre inválido`);
      }
      if (typeof item.value !== 'number' || item.value < 0) {
        errors.push(`Categoría ${index + 1}: valor debe ser número positivo`);
      }
    });
  }

  // Validar estadísticas por estado
  if (!statistics.byStatus || !Array.isArray(statistics.byStatus)) {
    errors.push('Estadísticas por estado no válidas');
  } else {
    statistics.byStatus.forEach((item, index) => {
      if (!item.name || typeof item.name !== 'string') {
        errors.push(`Estado ${index + 1}: nombre inválido`);
      }
      if (typeof item.value !== 'number' || item.value < 0) {
        errors.push(`Estado ${index + 1}: valor debe ser número positivo`);
      }
    });
  }

  // Validar total de documentos
  if (typeof statistics.totalDocuments !== 'number' || statistics.totalDocuments < 0) {
    errors.push('Total de documentos debe ser número positivo');
  }

  return {
    isValid: errors.length === 0,
    errors,
    hasEnoughData: statistics.totalDocuments >= 3 // Mínimo para estadísticas significativas
  };
};

// Función para verificar si hay suficientes datos para mostrar gráficos
export const hasEnoughDataForCharts = (documents, minDocuments = 3) => {
  if (!Array.isArray(documents)) return false;
  
  const validDocs = documents.filter(doc => 
    doc.category && doc.status && typeof doc.id !== 'undefined'
  );
  
  return validDocs.length >= minDocuments;
};

// Funciones auxiliares
const isValidDate = (dateString) => {
  const regex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateString.match(regex)) return false;
  
  const date = new Date(dateString);
  const timestamp = date.getTime();
  return typeof timestamp === 'number' && !isNaN(timestamp);
};

const isValidFileSize = (fileSize) => {
  const regex = /^\d+(\.\d+)?\s*(B|KB|MB|GB)$/i;
  return regex.test(fileSize.trim());
};

// Exportar todas las validaciones
export default {
  validateDocument,
  validateDocumentsArray,
  validateChartData,
  hasEnoughDataForCharts
};