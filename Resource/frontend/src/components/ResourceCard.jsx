// Displays resource metadata and download action.
const ResourceCard = ({ resource, showDelete = false, onDelete }) => {
  return (
    <article className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-800">{resource.title}</h3>
      <p className="text-slate-600 mt-1">{resource.description}</p>

      <div className="mt-3 grid grid-cols-2 gap-2 text-sm text-slate-700">
        <p>
          <span className="font-medium">Degree:</span> {resource.degree}
        </p>
        <p>
          <span className="font-medium">Year:</span> {resource.year}
        </p>
        <p>
          <span className="font-medium">Subject:</span> {resource.subject}
        </p>
        <p>
          <span className="font-medium">Uploaded:</span>{" "}
          {new Date(resource.uploadDate).toLocaleDateString()}
        </p>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <a
          href={resource.fileUrl}
          target="_blank"
          rel="noreferrer"
          className="bg-brand-600 text-white px-3 py-2 rounded-md hover:bg-brand-700"
        >
          Download
        </a>

        {showDelete && (
          <button
            type="button"
            onClick={() => onDelete(resource._id)}
            className="bg-red-600 text-white px-3 py-2 rounded-md hover:bg-red-700"
          >
            Delete
          </button>
        )}
      </div>
    </article>
  );
};

export default ResourceCard;
