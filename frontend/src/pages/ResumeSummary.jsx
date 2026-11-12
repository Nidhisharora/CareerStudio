import { useState } from "react";
import { Sparkles, Copy, Check, Clock, FileText, Loader2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { toast } from "react-toastify";
import api from "../services/api";
import InputField from "../components/InputField";

export default function ResumeSummary() {
  const [form, setForm] = useState({
    name: "",
    target_role: "",
    education: "",
    experience: "",
    skills: "",
    projects: "",
    achievements: "",
  });

  const [errors, setErrors] = useState({});
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [duration, setDuration] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error on user edit
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const toList = (str) =>
    str.split(",").map((s) => s.trim()).filter(Boolean);

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Full Name is required.";
    }
    if (!form.target_role.trim()) {
      newErrors.target_role = "Target Job Role is required.";
    }
    if (!form.education.trim()) {
      newErrors.education = "Education is required.";
    }
    if (!form.experience.trim()) {
      newErrors.experience = "Experience / Background is required.";
    }
    if (!form.skills.trim()) {
      newErrors.skills = "Technical Skills are required (comma separated).";
    } else if (toList(form.skills).length === 0) {
      newErrors.skills = "Please provide at least one valid skill.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleGenerate = async (e) => {
    if (e) e.preventDefault();
    if (loading) return; // Prevent multiple simultaneous submissions

    if (!validate()) {
      toast.error("Please fill in all required fields before generating.");
      return;
    }

    setLoading(true);
    setOutput("");
    setDuration(null);
    setCopied(false);

    try {
      const response = await api.post("/generate-summary", {
        name: form.name.trim(),
        target_role: form.target_role.trim(),
        education: form.education.trim(),
        experience: form.experience.trim(),
        skills: toList(form.skills),
        projects: toList(form.projects),
        achievements: toList(form.achievements),
      });

      setOutput(response.data.summary);
      if (response.data.duration) {
        setDuration(response.data.duration);
      }
      toast.success("Resume summary generated successfully!");
    } catch (err) {
      console.error(err);
      const apiMsg = err.response?.data?.message || err.response?.data?.detail;
      const displayMsg = Array.isArray(apiMsg)
        ? apiMsg.join(" ")
        : apiMsg || "Something went wrong. Please check your backend connection.";
      setOutput(`⚠️ ${displayMsg}`);
      toast.error(displayMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      toast.success("Copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error(err);
      toast.error("Failed to copy text.");
    }
  };

  const wordCount = output ? output.trim().split(/\s+/).filter(Boolean).length : 0;

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(99,102,241,0.10),transparent_60%)]" />

      <section className="max-w-6xl mx-auto px-6 pt-40 pb-24">
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium text-indigo-300 mb-4">
            <Sparkles size={12} /> RESUME SUMMARY
          </div>
          <h1 className="text-3xl font-bold text-white">Resume Summary Generator</h1>
          <p className="mt-2 text-slate-400 text-sm">
            Generate an ATS-optimized, high-impact resume summary (150–200 words) tailored to your target role.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 items-start">
          {/* Form Card */}
          <div className="rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-md p-8 space-y-4">
            <h2 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
              <FileText size={18} className="text-indigo-400" />
              Candidate Information
            </h2>

            <InputField
              label="Full Name"
              name="name"
              placeholder="e.g. Alex Johnson"
              value={form.name}
              onChange={handleChange}
              error={errors.name}
              required
            />

            <InputField
              label="Target Job Role"
              name="target_role"
              placeholder="e.g. Senior Full Stack Engineer"
              value={form.target_role}
              onChange={handleChange}
              error={errors.target_role}
              required
            />

            <InputField
              label="Education"
              name="education"
              placeholder="e.g. B.S. in Computer Science, State University"
              value={form.education}
              onChange={handleChange}
              error={errors.education}
              required
            />

            <InputField
              label="Experience / Background"
              name="experience"
              placeholder="e.g. 4+ years architecting web applications and microservices"
              value={form.experience}
              onChange={handleChange}
              error={errors.experience}
              required
              isTextArea
              rows={2}
            />

            <InputField
              label="Technical Skills"
              name="skills"
              placeholder="React, TypeScript, Node.js, Python, PostgreSQL, AWS"
              value={form.skills}
              onChange={handleChange}
              error={errors.skills}
              required
              isTextArea
              rows={2}
            />

            <InputField
              label="Key Projects"
              name="projects"
              placeholder="Cloud e-commerce platform, Real-time chat microservice"
              value={form.projects}
              onChange={handleChange}
              isTextArea
              rows={2}
            />

            <InputField
              label="Achievements"
              name="achievements"
              placeholder="Boosted system throughput by 40%, Top Hackathon Winner"
              value={form.achievements}
              onChange={handleChange}
              isTextArea
              rows={2}
            />

            <button
              type="button"
              onClick={handleGenerate}
              disabled={loading}
              className="w-full mt-2 flex items-center justify-center gap-2 rounded-lg bg-indigo-500 py-3 text-sm font-semibold text-black hover:bg-indigo-400 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-500/20"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Generating Summary...
                </>
              ) : (
                <>
                  
                  Generate Resume Summary
                </>
              )}
            </button>
          </div>

          {/* Result Card */}
          <div className="rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-md p-8 min-h-[520px] flex flex-col">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/5">
              <div>
                <h2 className="text-lg font-semibold text-white">AI Output</h2>
                <div className="flex items-center gap-3 mt-1 text-xs text-slate-400">
                  {duration !== null && (
                    <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                      <Clock size={12} /> {duration}s
                    </span>
                  )}
                  {wordCount > 0 && <span>{wordCount} words </span>}
                </div>
              </div>

              {output && (
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition"
                >
                  {copied ? (
                    <>
                      <Check size={14} className="text-emerald-400" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy size={14} />
                      Copy Output
                    </>
                  )}
                </button>
              )}
            </div>

            <div className="text-sm text-slate-300 leading-relaxed prose prose-invert prose-sm max-w-none flex-1 overflow-y-auto">
              {loading ? (
                <div className="flex flex-col items-center justify-center h-64 gap-3 text-slate-400">
                  <Loader2 size={32} className="animate-spin text-indigo-400" />
                  <p className="text-sm">Synthesizing ATS-optimized summary...</p>
                </div>
              ) : output ? (
                <ReactMarkdown>{output}</ReactMarkdown>
              ) : (
                <div className="flex flex-col items-center justify-center h-64 text-center text-slate-500">
                  <p>Fill out the candidate details and click "Generate Resume Summary".</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
