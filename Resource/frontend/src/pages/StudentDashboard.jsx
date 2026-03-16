import { useEffect, useState } from "react";
import FilterBar from "../components/FilterBar";
import ResourceCard from "../components/ResourceCard";
import {
  filterResourcesByDegreeYear,
  getAllResources,
} from "../services/resourceService";

// Student dashboard for browsing and filtering resources.
const StudentDashboard = () => {
  const [resources, setResources] = useState([]);
  const [degree, setDegree] = useState("");
  const [year, setYear] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchAllResources = async () => {
    setLoading(true);
    setError("");

    try {
      const data = await getAllResources();
      setResources(data);
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Failed to load resources");
    } finally {
      setLoading(false);
    }
  };

  const applyFilter = async () => {
    setLoading(true);
    setError("");

    try {
      const data = await filterResourcesByDegreeYear(degree, year);
      setResources(data);
    } catch (apiError) {
      setError(
        apiError.response?.data?.message || "Failed to filter resources",
      );
    } finally {
      setLoading(false);
    }
  };

  const resetFilter = () => {
    setDegree("");
    setYear("");
    fetchAllResources();
  };

  useEffect(() => {
    fetchAllResources();
  }, []);

  return (
    <section className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-slate-800">Student Dashboard</h1>
      <p className="text-slate-600 mt-1">
        Browse and download resources based on your program.
      </p>

      <div className="mt-6">
        <FilterBar
          degree={degree}
          year={year}
          onDegreeChange={setDegree}
          onYearChange={setYear}
          onApply={applyFilter}
          onReset={resetFilter}
        />
      </div>

      {error && <p className="text-red-600 mt-4">{error}</p>}
      {loading && <p className="text-slate-600 mt-4">Loading resources...</p>}

      {!loading && resources.length === 0 && (
        <p className="text-slate-600 mt-4">
          No resources found for selected filters.
        </p>
      )}

      <div className="mt-6 grid md:grid-cols-2 gap-4">
        {resources.map((resource) => (
          <ResourceCard key={resource._id} resource={resource} />
        ))}
      </div>
    </section>
  );
};

export default StudentDashboard;
