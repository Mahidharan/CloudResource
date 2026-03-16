import api from "./api";

// Resource API calls used by student and faculty dashboards.
export const getAllResources = async () => {
  const response = await api.get("/resources");
  return response.data;
};

export const filterResourcesByDegreeYear = async (degree, year) => {
  const params = new URLSearchParams();
  if (degree) params.append("degree", degree);
  if (year) params.append("year", year);

  const response = await api.get(`/resources/filter?${params.toString()}`);
  return response.data;
};

export const uploadResource = async (formData) => {
  const response = await api.post("/resources/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

export const getMyResources = async () => {
  const response = await api.get("/resources/my");
  return response.data;
};

export const deleteResourceById = async (id) => {
  const response = await api.delete(`/resources/${id}`);
  return response.data;
};
