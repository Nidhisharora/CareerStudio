import { useState } from "react";
import { Sparkles, Copy, Check, Clock, Loader2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { toast } from "react-toastify";
import api from "../services/api";
import InputField from "../components/InputField";

export default function SkillEnhancer() {
  const [targetRole, setTargetRole] = useState("");
  const [skills, setSkills] = useState("");
  const [errors, setErrors] = useState({});
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [duration, setDuration] = useState(null);
  const [copied, setCopied] = useState(false);

  const toList = (str) =>
    str.split(",").map((s) => s.trim()).filter(Boolean);

  const validate = () => {
    const newErrors = {};

    if (!targetRole.trim()) {
      newErrors.targetRole = "Target Job Role is required.";
    }
    if (!skills.trim()) {
      newErrors.skills = "Technical skills are required (comma separated).";
    } else if (toList(skills).length === 0) {
      newErrors.skills = "Please list at least one valid technical skill.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleGenerate = async (e) => {
    if (e) e.preventDefault();
    if (loading) return;

    if (!validate()) {
      toast.error("Please fill in both Target Role and Skills before enhancing.");
      return;
    }

    setLoading(true);
    setOutput("");
    setDuration(null);
    setCopied(false);

    try {
      const response = await api.post("/enhance-skills", {
        skills: toList(skills),
        target_role: targetRole.trim(),
      });

      setOutput(response.data.enhanced_skills);
      if (response.data.duration) {
        setDuration(response.data.duration);
      }
      toast.success("Skills enhanced successfully!");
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

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(99,102,241,0.10),transparent_60%)]" />

      <section className="max-w-6xl mx-auto px-6 pt-40 pb-24">
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium text-indigo-300 mb-4">
            <Sparkles size={12} /> SKILL ENHANCER
          </div>
          <h1 className="text-3xl font-bold text-white">Skill Enhancer</h1>
          <p className="mt-2 text-slate-400 text-sm">
            Categorize and elevate your technical skills to match ATS keywords and industry job requirements.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 items-start">
          {/* Form Card */}
          <div className="rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-md p-8 space-y-4">
            <h2 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
        
              Skill Details
            </h2>

            <InputField
              label="Target Job Role"
              name="targetRole"
              placeholder="e.g. Lead Machine Learning Engineer"
              value={targetRole}
              onChange={(e) => {
                setTargetRole(e.target.value);
                if (errors.targetRole) setErrors((prev) => ({ ...prev, targetRole: "" }));
              }}
              error={errors.targetRole}
              required
            />

            <InputField
              label="Current Technical Skills"
              name="skills"
              placeholder="Python, PyTorch, SQL, Pandas, Scikit-Learn, Docker"
              value={skills}
              onChange={(e) => {
                setSkills(e.target.value);
                if (errors.skills) setErrors((prev) => ({ ...prev, skills: "" }));
              }}
              error={errors.skills}
              required
              isTextArea
              rows={8}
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
                  Enhancing Skills...
                </>
              ) : (
                <>
                  
                  Enhance Skills
                </>
              )}
            </button>
          </div>

          {/* Result Card */}
          <div className="rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-md p-8 min-h-[460px] flex flex-col">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/5">
              <div>
                <h2 className="text-lg font-semibold text-white">AI Output</h2>
                {duration !== null && (
                  <div className="mt-1 text-xs text-emerald-400 font-medium flex items-center gap-1">
                    <Clock size={12} /> Generated in {duration}s
                  </div>
                )}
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
                      Copy Skills
                    </>
                  )}
                </button>
              )}
            </div>

            <div className="text-sm text-slate-300 leading-relaxed prose prose-invert prose-sm max-w-none flex-1 overflow-y-auto">
              {loading ? (
                <div className="flex flex-col items-center justify-center h-64 gap-3 text-slate-400">
                  <Loader2 size={32} className="animate-spin text-indigo-400" />
                  <p className="text-sm">Structuring skill categories and identifying keyword gaps...</p>
                </div>
              ) : output ? (
                <ReactMarkdown>{output}</ReactMarkdown>
              ) : (
                <div className="flex flex-col items-center justify-center h-64 text-center text-slate-500">
                  <p>Enter your target role and comma-separated skills list.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
