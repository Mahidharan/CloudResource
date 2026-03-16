// Provides degree/year filter controls for student resource discovery.
const FilterBar = ({
  degree,
  year,
  onDegreeChange,
  onYearChange,
  onApply,
  onReset,
}) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col md:flex-row gap-3 md:items-end">
      <div className="flex-1">
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Degree
        </label>
        <select
          value={degree}
          onChange={(event) => onDegreeChange(event.target.value)}
          className="w-full border border-slate-300 rounded-md px-3 py-2"
        >
          <option value="">All Degrees</option>
          <option value="BCA">BCA</option>
          <option value="BSc">BSc</option>
          <option value="BTech">BTech</option>
          <option value="MCA">MCA</option>
          <option value="MSc">MSc</option>
        </select>
      </div>

      <div className="flex-1">
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Year
        </label>
        <select
          value={year}
          onChange={(event) => onYearChange(event.target.value)}
          className="w-full border border-slate-300 rounded-md px-3 py-2"
        >
          <option value="">All Years</option>
          <option value="1st">1st</option>
          <option value="2nd">2nd</option>
          <option value="3rd">3rd</option>
          <option value="4th">4th</option>
        </select>
      </div>

      <button
        type="button"
        onClick={onApply}
        className="bg-brand-600 text-white px-4 py-2 rounded-md hover:bg-brand-700"
      >
        Apply Filter
      </button>

      <button
        type="button"
        onClick={onReset}
        className="bg-slate-200 text-slate-800 px-4 py-2 rounded-md hover:bg-slate-300"
      >
        Reset
      </button>
    </div>
  );
};

export default FilterBar;
