import { useState } from "react";
import { Mail, Sparkles, Copy, Check, Clock, Loader2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { toast } from "react-toastify";
import api from "../services/api";
import InputField from "../components/InputField";

export default function CoverLetter() {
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
      newErrors.experience = "Experience summary is required.";
    }
    if (!form.skills.trim()) {
      newErrors.skills = "Technical Skills are required (comma separated).";
    } else if (toList(form.skills).length === 0) {
      newErrors.skills = "Please provide at least one valid technical skill.";
    }
    if (!form.projects.trim()) {
      newErrors.projects = "Projects are required to personalize your cover letter.";
    } else if (toList(form.projects).length === 0) {
      newErrors.projects = "Please list at least one project.";
    }
    if (!form.achievements.trim()) {
      newErrors.achievements = "Achievements are required to showcase measurable impact.";
    } else if (toList(form.achievements).length === 0) {
      newErrors.achievements = "Please list at least one achievement.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleGenerate = async (e) => {
    if (e) e.preventDefault();
    if (loading) return;

    if (!validate()) {
      toast.error("Please fill in all required fields to generate a personalized cover letter.");
      return;
    }

    setLoading(true);
    setOutput("");
    setDuration(null);
    setCopied(false);

    try {
      const response = await api.post("/generate-cover-letter", {
        name: form.name.trim(),
        target_role: form.target_role.trim(),
        education: form.education.trim(),
        experience: form.experience.trim(),
        skills: toList(form.skills),
        projects: toList(form.projects),
        achievements: toList(form.achievements),
      });

      setOutput(response.data.cover_letter);
      if (response.data.duration) {
        setDuration(response.data.duration);
      }
      toast.success("Cover letter generated successfully!");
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
            <Mail size={12} /> COVER LETTER
          </div>
          <h1 className="text-3xl font-bold text-white">Cover Letter Generator</h1>
          <p className="mt-2 text-slate-400 text-sm">
            Craft a compelling, tailored cover letter (250–350 words) spotlighting your skills and achievements.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 items-start">
          {/* Form Card */}
          <div className="rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-md p-8 space-y-4">
            <h2 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
              <Mail size={18} className="text-indigo-400" />
              Application Details
            </h2>

            <InputField
              label="Full Name"
              name="name"
              placeholder="e.g. Jordan Smith"
              value={form.name}
              onChange={handleChange}
              error={errors.name}
              required
            />

            <InputField
              label="Target Job Role"
              name="target_role"
              placeholder="e.g. Senior Backend Engineer"
              value={form.target_role}
              onChange={handleChange}
              error={errors.target_role}
              required
            />

            <InputField
              label="Education"
              name="education"
              placeholder="e.g. M.S. in Software Engineering, Tech University"
              value={form.education}
              onChange={handleChange}
              error={errors.education}
              required
            />

            <InputField
              label="Experience Summary"
              name="experience"
              placeholder="e.g. 5 years designing high-throughput distributed microservices"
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
              placeholder="Java, Spring Boot, Kubernetes, PostgreSQL, Kafka, Redis"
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
              placeholder="Distributed payment engine processing $10M daily transactions"
              value={form.projects}
              onChange={handleChange}
              error={errors.projects}
              required
              isTextArea
              rows={2}
            />

            <InputField
              label=" Achievements"
              name="achievements"
              placeholder="Reduced p99 API latency by 50%, led cross-functional team of 6"
              value={form.achievements}
              onChange={handleChange}
              error={errors.achievements}
              required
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
                  Generating Cover Letter...
                </>
              ) : (
                <>
                  
                  Generate Cover Letter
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
                  {wordCount > 0 && <span>{wordCount} words (Target: 250–350)</span>}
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
                      Copy Letter
                    </>
                  )}
                </button>
              )}
            </div>

            <div className="text-sm text-slate-300 leading-relaxed prose prose-invert prose-sm max-w-none flex-1 overflow-y-auto">
              {loading ? (
                <div className="flex flex-col items-center justify-center h-64 gap-3 text-slate-400">
                  <Loader2 size={32} className="animate-spin text-indigo-400" />
                  <p className="text-sm">Composing tailored cover letter...</p>
                </div>
              ) : output ? (
                <ReactMarkdown>{output}</ReactMarkdown>
              ) : (
                <div className="flex flex-col items-center justify-center h-64 text-center text-slate-500">
                  <p>Complete all required sections and click "Generate Cover Letter".</p>
                  
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
