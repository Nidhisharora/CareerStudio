import { useState } from "react";
import { FolderKanban, Sparkles, Copy, Check, Clock, Loader2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { toast } from "react-toastify";
import api from "../services/api";
import InputField from "../components/InputField";

export default function ProjectImprover() {
  const [form, setForm] = useState({
    projectName: "",
    targetRole: "",
    technologies: "",
    project: "",
    keyFeatures: "",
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

    if (!form.projectName.trim()) {
      newErrors.projectName = "Project Name is required.";
    }
    if (!form.targetRole.trim()) {
      newErrors.targetRole = "Target Job Role is required.";
    }
    if (!form.technologies.trim()) {
      newErrors.technologies = "Technologies Used are required (comma separated).";
    } else if (toList(form.technologies).length === 0) {
      newErrors.technologies = "Please provide at least one valid technology.";
    }
    if (!form.project.trim()) {
      newErrors.project = "Original Project Description is required.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleGenerate = async (e) => {
    if (e) e.preventDefault();
    if (loading) return;

    if (!validate()) {
      toast.error("Please fill in all required fields before improving the project description.");
      return;
    }

    setLoading(true);
    setOutput("");
    setDuration(null);
    setCopied(false);

    try {
      const response = await api.post("/improve-project", {
        project_name: form.projectName.trim(),
        target_role: form.targetRole.trim(),
        technologies: toList(form.technologies),
        project: form.project.trim(),
        key_features: form.keyFeatures.trim(),
      });

      setOutput(response.data.improved_project);
      if (response.data.duration) {
        setDuration(response.data.duration);
      }
      toast.success("Project description improved successfully!");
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
            <FolderKanban size={12} /> PROJECT IMPROVER
          </div>
          <h1 className="text-3xl font-bold text-white">Project Description Improver</h1>
          
        </div>

        <div className="grid gap-6 lg:grid-cols-2 items-start">
          {/* Form Card */}
          <div className="rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-md p-8 space-y-4">
            <h2 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
              <FolderKanban size={18} className="text-indigo-400" />
              Project Information
            </h2>

            <InputField
              label="Project Name"
              name="projectName"
              placeholder="e.g. Distributed Cloud Task Scheduler"
              value={form.projectName}
              onChange={handleChange}
              error={errors.projectName}
              required
            />

            <InputField
              label="Target Job Role"
              name="targetRole"
              placeholder="e.g. Senior DevOps / Platform Engineer"
              value={form.targetRole}
              onChange={handleChange}
              error={errors.targetRole}
              required
            />

            <InputField
              label="Technologies Used"
              name="technologies"
              placeholder="e.g. Go, Docker, Kubernetes, Terraform, AWS, Prometheus"
              value={form.technologies}
              onChange={handleChange}
              error={errors.technologies}
              required
            />

            <InputField
              label="Original Project Description"
              name="project"
              placeholder="Paste your draft or current bullet points here..."
              value={form.project}
              onChange={handleChange}
              error={errors.project}
              required
              isTextArea
              rows={6}
            />

            <InputField
              label="Key Features"
              name="keyFeatures"
              placeholder="e.g. Multi-cluster failover, auto-scaling worker nodes, sub-second latency"
              value={form.keyFeatures}
              onChange={handleChange}
              isTextArea
              rows={3}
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
                  Improving Project Description...
                </>
              ) : (
                <>
                  
                  Improve Description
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
                  {wordCount > 0 && <span>{wordCount} words (Target: 100–150)</span>}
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
                      Copy Description
                    </>
                  )}
                </button>
              )}
            </div>

            <div className="text-sm text-slate-300 leading-relaxed prose prose-invert prose-sm max-w-none flex-1 overflow-y-auto">
              {loading ? (
                <div className="flex flex-col items-center justify-center h-64 gap-3 text-slate-400">
                  <Loader2 size={32} className="animate-spin text-indigo-400" />
                  <p className="text-sm">Restructuring for measurable impact & ATS keywords...</p>
                </div>
              ) : output ? (
                <ReactMarkdown>{output}</ReactMarkdown>
              ) : (
                <div className="flex flex-col items-center justify-center h-64 text-center text-slate-500">
                  <p>Provide project name, target role, technologies, and original description.</p>
                  
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
