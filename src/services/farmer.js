import API from "./api";

/**
 * Farmer Service - High-level API calls for Farmer operations.
 */
export const FarmerService = {
  // Fields
  getFields: () => API.get("/fields"),
  getFieldById: (id) => API.get(`/fields/${id}`),
  createField: (data) => API.post("/fields", data),
  updateField: (id, data) => API.put(`/fields/${id}`, data),
  deleteField: (id) => API.delete(`/fields/${id}`),

  // Crops
  getCrops: () => API.get("/crops"),
  getCropById: (id) => API.get(`/crops/${id}`),
  createCrop: (data) => API.post("/crops", data),
  updateCrop: (id, data) => API.put(`/crops/${id}`, data),
  deleteCrop: (id) => API.delete(`/crops/${id}`),

  // Lifecycle
  getLifecycleRecords: (cropId) => API.get(`/lifecycle/crop/${cropId}`),
  createLifecycleRecord: (data) => API.post("/lifecycle", data),

  // Activities
  getMeasurements: (lifecycleId) => API.get(`/measurements/${lifecycleId}`),
  createMeasurement: (data) => API.post("/measurements", data),
  getPhotos: (lifecycleId) => API.get(`/photos/${lifecycleId}`),
  createPhoto: (data) => API.post("/photos", data),
  getIrrigation: (lifecycleId) => API.get(`/irrigation/${lifecycleId}`),
  createIrrigation: (data) => API.post("/irrigation", data),
  getTreatments: (lifecycleId) => API.get(`/treatments/${lifecycleId}`),
  createTreatment: (data) => API.post("/treatments", data),
  getDiseasePests: (lifecycleId) => API.get(`/disease-pest/${lifecycleId}`),
  createDiseasePest: (data) => API.post("/disease-pest", data),
  getHarvest: (cropId) => API.get(`/harvest/${cropId}`),
  createHarvest: (data) => API.post("/harvest", data),

  // Tasks
  getTasks: (cropId) => API.get(`/tasks/${cropId}`),
  createTask: (data) => API.post("/tasks", data),
  updateTask: (id, data) => API.put(`/tasks/${id}`, data),
};

export default FarmerService;
