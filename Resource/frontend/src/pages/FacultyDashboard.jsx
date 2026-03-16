import { useEffect, useState } from "react";
import ResourceCard from "../components/ResourceCard";
import {
  deleteResourceById,
  getMyResources,
  uploadResource,
} from "../services/resourceService";

// Faculty dashboard for uploading and managing owned resources.
const FacultyDashboard = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    degree: "BCA",
    year: "1st",
    subject: "",
    file: null,
  });
  const [resources, setResources] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchMyResources = async () => {
    try {
      const data = await getMyResources();
      setResources(data);
    } catch (apiError) {
      setError(
        apiError.response?.data?.message || "Failed to fetch your resources",
      );
    }
  };

  useEffect(() => {
    fetchMyResources();
  }, []);

  const handleChange = (event) => {
    const { name, value, files } = event.target;
    if (name === "file") {
      setFormData((prev) => ({ ...prev, file: files[0] || null }));
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpload = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    try {
      const payload = new FormData();
      payload.append("title", formData.title);
      payload.append("description", formData.description);
      payload.append("degree", formData.degree);
      payload.append("year", formData.year);
      payload.append("subject", formData.subject);
      payload.append("file", formData.file);

      await uploadResource(payload);

      setMessage("Resource uploaded successfully.");
      setFormData({
        title: "",
        description: "",
        degree: "BCA",
        year: "1st",
        subject: "",
        file: null,
      });
      fetchMyResources();
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Resource upload failed");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    setError("");
    setMessage("");

    try {
      await deleteResourceById(id);
      setMessage("Resource deleted successfully.");
      fetchMyResources();
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Delete failed");
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-slate-800">Faculty Dashboard</h1>
      <p className="text-slate-600 mt-1">
        Upload and manage your academic resources.
      </p>

      <form
        onSubmit={handleUpload}
        className="mt-6 bg-white border border-slate-200 rounded-xl p-5 space-y-4"
      >
        <h2 className="text-xl font-semibold text-slate-800">
          Upload New Resource
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Title
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full border border-slate-300 rounded-md px-3 py-2"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Subject
            </label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className="w-full border border-slate-300 rounded-md px-3 py-2"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={3}
            className="w-full border border-slate-300 rounded-md px-3 py-2"
            required
          />
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Degree
            </label>
            <select
              name="degree"
              value={formData.degree}
              onChange={handleChange}
              className="w-full border border-slate-300 rounded-md px-3 py-2"
            >
              <option value="BCA">BCA</option>
              <option value="BSc">BSc</option>
              <option value="BTech">BTech</option>
              <option value="MCA">MCA</option>
              <option value="MSc">MSc</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Year
            </label>
            <select
              name="year"
              value={formData.year}
              onChange={handleChange}
              className="w-full border border-slate-300 rounded-md px-3 py-2"
            >
              <option value="1st">1st</option>
              <option value="2nd">2nd</option>
              <option value="3rd">3rd</option>
              <option value="4th">4th</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              File Upload
            </label>
            <input
              type="file"
              name="file"
              onChange={handleChange}
              className="w-full border border-slate-300 rounded-md px-3 py-2"
              required
            />
          </div>
        </div>

        {message && <p className="text-green-700 text-sm">{message}</p>}
        {error && <p className="text-red-600 text-sm">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="bg-brand-600 text-white px-4 py-2 rounded-md hover:bg-brand-700 disabled:opacity-60"
        >
          {loading ? "Uploading..." : "Upload Resource"}
        </button>
      </form>

      <section className="mt-8">
        <h2 className="text-2xl font-semibold text-slate-800">
          Manage Uploaded Resources
        </h2>
        <div className="mt-4 grid md:grid-cols-2 gap-4">
          {resources.map((resource) => (
            <ResourceCard
              key={resource._id}
              resource={resource}
              showDelete
              onDelete={handleDelete}
            />
          ))}
        </div>

        {resources.length === 0 && (
          <p className="text-slate-600 mt-3">No resources uploaded yet.</p>
        )}
      </section>
    </section>
  );
};

export default FacultyDashboard;
