import API from "./api";

/**
 * Breeder Service - High-level API calls for Breeder operations.
 */
export const BreederService = {
  // Dashboard & Overview
  getOverview: () => API.get("/breeder/overview"),
  getTopVarieties: () => API.get("/breeder/top-varieties"),
  getRecentActivity: () => API.get("/breeder/recent-activity"),
  getProfile: () => API.get("/breeder/profile"),
  updateProfile: (data) => API.put("/breeder/profile", data),

  // Programs
  getPrograms: () => API.get("/breeding-programs"),
  getProgramById: (id) => API.get(`/breeding-programs/${id}`),
  createProgram: (data) => API.post("/breeding-programs", data),
  updateProgram: (id, data) => API.put(`/breeding-programs/${id}`, data),
  deleteProgram: (id) => API.delete(`/breeding-programs/${id}`),

  // Crosses
  getCrosses: () => API.get("/breeding-crosses"),
  getCrossById: (id) => API.get(`/breeding-crosses/${id}`),
  createCross: (data) => API.post("/breeding-crosses", data),
  updateCross: (id, data) => API.put(`/breeding-crosses/${id}`, data),
  deleteCross: (id) => API.delete(`/breeding-crosses/${id}`),

  // Trials
  getTrials: () => API.get("/breeding-trials"),
  getTrialById: (id) => API.get(`/breeding-trials/${id}`),
  createTrial: (data) => API.post("/breeding-trials", data),
  updateTrial: (id, data) => API.put(`/breeding-trials/${id}`, data),
  deleteTrial: (id) => API.delete(`/breeding-trials/${id}`),

  // Observations
  getObservations: (trialId) => API.get(`/trial-observations/trial/${trialId}`),
  getObservationById: (id) => API.get(`/trial-observations/${id}`),
  createObservation: (data) => API.post("/trial-observations", data),
  updateObservation: (id, data) => API.put(`/trial-observations/${id}`, data),
  deleteObservation: (id) => API.delete(`/trial-observations/${id}`),

  // Analytics
  getAnalytics: (programId) => API.get(`/breeder/analytics${programId ? `?programId=${programId}` : ""}`),
};

export default BreederService;
