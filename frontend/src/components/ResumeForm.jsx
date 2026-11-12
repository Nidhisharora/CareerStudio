import { useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";
import { FaFileAlt, FaEnvelope, FaRocket, FaTools } from "react-icons/fa";

function ResumeForm({ setResult, loading, setLoading, setResultTitle, darkMode }) {
  const [formData, setFormData] = useState({
    name: "",
    target_role: "",
    education: "",
    experience: "",
    skills: "",
    projects: "",
    achievements: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateResumeSummary = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = "Full Name is required.";
    if (!formData.target_role.trim()) errs.target_role = "Target Role is required.";
    if (!formData.education.trim()) errs.education = "Education is required.";
    if (!formData.experience.trim()) errs.experience = "Experience is required.";
    if (!formData.skills.trim()) errs.skills = "Skills are required.";
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      toast.error("Please fill in Name, Role, Education, Experience, and Skills.");
      return false;
    }
    return true;
  };

  const validateCoverLetter = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = "Full Name is required.";
    if (!formData.target_role.trim()) errs.target_role = "Target Role is required.";
    if (!formData.education.trim()) errs.education = "Education is required.";
    if (!formData.experience.trim()) errs.experience = "Experience is required.";
    if (!formData.skills.trim()) errs.skills = "Skills are required.";
    if (!formData.projects.trim()) errs.projects = "Projects are required.";
    if (!formData.achievements.trim()) errs.achievements = "Achievements are required.";
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      toast.error("All fields (including Projects & Achievements) are required for Cover Letter.");
      return false;
    }
    return true;
  };

  const buildRequestData = () => ({
    name: formData.name.trim(),
    target_role: formData.target_role.trim(),
    education: formData.education.trim(),
    experience: formData.experience.trim(),
    skills: formData.skills.split(",").map((s) => s.trim()).filter(Boolean),
    projects: formData.projects.split(",").map((p) => p.trim()).filter(Boolean),
    achievements: formData.achievements.split(",").map((a) => a.trim()).filter(Boolean),
  });

  const generateSummary = async () => {
    if (loading) return;
    if (!validateResumeSummary()) return;

    setResult("");
    setLoading(true);
    setResultTitle("📝 Resume Summary");

    try {
      const response = await api.post("/generate-summary", buildRequestData());
      toast.success("Resume summary generated!");
      setResult(response.data.summary);
    } catch (error) {
      console.error(error);
      const msg = error.response?.data?.message || "Failed to generate summary.";
      setResult(`⚠️ ${msg}`);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const generateCoverLetter = async () => {
    if (loading) return;
    if (!validateCoverLetter()) return;

    setResult("");
    setLoading(true);
    setResultTitle("💌 Cover Letter");

    try {
      const response = await api.post("/generate-cover-letter", buildRequestData());
      toast.success("Cover letter generated!");
      setResult(response.data.cover_letter);
    } catch (error) {
      console.error(error);
      const msg = error.response?.data?.message || "Failed to generate cover letter.";
      setResult(`⚠️ ${msg}`);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const improveProject = async () => {
    if (loading) return;
    const errs = {};
    if (!formData.target_role.trim()) errs.target_role = "Target Role is required.";
    if (!formData.projects.trim()) errs.projects = "Project description is required.";
    setErrors(errs);

    if (Object.keys(errs).length > 0) {
      toast.error("Please provide both Target Role and Project Description.");
      return;
    }

    setResult("");
    setLoading(true);
    setResultTitle("🚀 Improved Project");

    try {
      const response = await api.post("/improve-project", {
        project: formData.projects.trim(),
        target_role: formData.target_role.trim(),
      });
      toast.success("Project description improved!");
      setResult(response.data.improved_project);
    } catch (error) {
      console.error(error);
      const msg = error.response?.data?.message || "Failed to improve project.";
      setResult(`⚠️ ${msg}`);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const enhanceSkills = async () => {
    if (loading) return;
    const errs = {};
    if (!formData.target_role.trim()) errs.target_role = "Target Role is required.";
    if (!formData.skills.trim()) errs.skills = "Skills are required.";
    setErrors(errs);

    if (Object.keys(errs).length > 0) {
      toast.error("Please provide both Target Role and Skills.");
      return;
    }

    setResult("");
    setResultTitle("⭐ Enhanced Skills");
    setLoading(true);

    try {
      const response = await api.post("/enhance-skills", {
        skills: formData.skills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean),
        target_role: formData.target_role.trim(),
      });
      toast.success("Skills enhanced!");
      setResult(response.data.enhanced_skills);
    } catch (error) {
      console.error(error);
      const msg = error.response?.data?.message || "Failed to enhance skills.";
      setResult(`⚠️ ${msg}`);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const getInputClass = (fieldName) => `
    w-full rounded-xl px-4 py-3.5 outline-none transition-all duration-300
    focus:ring-2 focus:ring-blue-500 focus:border-blue-500
    ${
      errors[fieldName]
        ? "border-red-500 bg-red-950/10 text-white placeholder-red-300"
        : darkMode
        ? "bg-gray-800 border border-gray-600 text-white placeholder-gray-400"
        : "bg-white border border-gray-300 text-gray-900 placeholder-gray-500"
    }
  `;

  return (
    <div
      className={`rounded-xl border shadow-xl p-8 transition-colors duration-300 ${
        darkMode ? "bg-gray-900 border-gray-700" : "bg-white border-gray-300"
      }`}
    >
      <h2 className={`text-4xl font-bold text-center mb-8 ${darkMode ? "text-white" : "text-gray-900"}`}>
        Resume Details
      </h2>

      <form className="grid md:grid-cols-2 gap-6" onSubmit={(e) => e.preventDefault()}>
        {/* Full Name */}
        <div>
          <label className={`block font-medium mb-2 ${darkMode ? "text-gray-200" : "text-gray-700"}`}>
            Full Name <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            className={getInputClass("name")}
          />
          {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
        </div>

        {/* Target Role */}
        <div>
          <label className="block font-medium mb-2">
            Target Role <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            name="target_role"
            placeholder="Software Engineer"
            value={formData.target_role}
            onChange={handleChange}
            className={getInputClass("target_role")}
          />
          {errors.target_role && <p className="text-red-400 text-xs mt-1">{errors.target_role}</p>}
        </div>

        {/* Education */}
        <div className="md:col-span-2">
          <label className="block font-medium mb-2">
            Education <span className="text-red-400">*</span>
          </label>
          <textarea
            rows="3"
            name="education"
            placeholder="Enter your education..."
            value={formData.education}
            onChange={handleChange}
            className={getInputClass("education")}
          />
          {errors.education && <p className="text-red-400 text-xs mt-1">{errors.education}</p>}
        </div>

        {/* Experience */}
        <div className="md:col-span-2">
          <label className="block font-medium mb-2">
            Experience <span className="text-red-400">*</span>
          </label>
          <textarea
            rows="3"
            name="experience"
            placeholder="Enter your experience..."
            value={formData.experience}
            onChange={handleChange}
            className={getInputClass("experience")}
          />
          {errors.experience && <p className="text-red-400 text-xs mt-1">{errors.experience}</p>}
        </div>

        {/* Skills */}
        <div className="md:col-span-2">
          <label className="block font-medium mb-2">
            Skills <span className="text-red-400">*</span>
          </label>
          <textarea
            rows="3"
            name="skills"
            placeholder="Java, Python, React, SQL..."
            value={formData.skills}
            onChange={handleChange}
            className={getInputClass("skills")}
          />
          {errors.skills && <p className="text-red-400 text-xs mt-1">{errors.skills}</p>}
        </div>

        {/* Projects */}
        <div className="md:col-span-2">
          <label className="block font-medium mb-2">Projects</label>
          <textarea
            rows="3"
            name="projects"
            placeholder="Describe your projects..."
            value={formData.projects}
            onChange={handleChange}
            className={getInputClass("projects")}
          />
          {errors.projects && <p className="text-red-400 text-xs mt-1">{errors.projects}</p>}
        </div>

        {/* Achievements */}
        <div className="md:col-span-2">
          <label className="block font-medium mb-2">Achievements</label>
          <textarea
            rows="3"
            name="achievements"
            placeholder="Your achievements..."
            value={formData.achievements}
            onChange={handleChange}
            className={getInputClass("achievements")}
          />
          {errors.achievements && <p className="text-red-400 text-xs mt-1">{errors.achievements}</p>}
        </div>

        {/* Button */}
        <div className="md:col-span-2 grid grid-cols-2 gap-4 mt-4">
          <button
            type="button"
            onClick={generateSummary}
            disabled={loading}
            className="bg-gradient-to-r from-blue-800 to-sky-700 text-white py-3.5 rounded-xl font-medium disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            {loading ? "Generating..." : "Generate Summary"}
          </button>

          <button
            type="button"
            onClick={generateCoverLetter}
            disabled={loading}
            className="bg-gradient-to-r from-emerald-500 to-green-500 text-white py-3.5 rounded-xl font-medium disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            {loading ? "Generating..." : "Cover Letter"}
          </button>

          <button
            type="button"
            onClick={improveProject}
            disabled={loading}
            className="bg-gradient-to-r from-violet-800 to-indigo-600 text-white py-3.5 rounded-xl font-medium disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            {loading ? "Improving..." : "Improve Project"}
          </button>

          <button
            type="button"
            onClick={enhanceSkills}
            disabled={loading}
            className="bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white py-3.5 rounded-xl font-medium disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            {loading ? "Enhancing..." : "Enhance Skills"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ResumeForm;
