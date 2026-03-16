import { Link } from "react-router-dom";

// Public landing page introducing the portal and role-specific flows.
const LandingPage = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <div className="bg-gradient-to-r from-brand-900 to-brand-600 rounded-2xl p-8 text-white">
        <h1 className="text-3xl md:text-5xl font-bold">
          Cloud Learning Resource Portal
        </h1>
        <p className="mt-4 text-base md:text-lg text-sky-100 max-w-2xl">
          A centralized platform where faculty upload academic resources and
          students discover, filter, and download learning materials by degree
          and academic year.
        </p>
        <div className="mt-6 flex gap-3">
          <Link
            to="/register"
            className="bg-white text-brand-700 px-5 py-2.5 rounded-md font-semibold"
          >
            Get Started
          </Link>
          <Link
            to="/login"
            className="border border-white px-5 py-2.5 rounded-md font-semibold"
          >
            Sign In
          </Link>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mt-8">
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="text-xl font-semibold text-slate-800">For Students</h2>
          <ul className="mt-3 text-slate-600 space-y-2 list-disc pl-5">
            <li>Browse all uploaded resources.</li>
            <li>Filter by degree and year quickly.</li>
            <li>Open and download files anytime.</li>
          </ul>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="text-xl font-semibold text-slate-800">For Faculty</h2>
          <ul className="mt-3 text-slate-600 space-y-2 list-disc pl-5">
            <li>Upload resources to Cloudinary.</li>
            <li>Categorize by degree, year, and subject.</li>
            <li>Manage your own uploaded files.</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default LandingPage;
