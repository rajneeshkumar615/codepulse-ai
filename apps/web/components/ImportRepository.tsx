// "use client";

// import { useState } from "react";
// import { motion } from "framer-motion";
// import { useRouter } from "next/navigation";
// import {
//   Globe,
//   Sparkles,
//   ArrowRight,
//   Loader2,
// } from "lucide-react";

// import { apiPost } from "@/lib/api";

// export default function ImportRepository() {
//   const router = useRouter();

//   const [name, setName] = useState("");
//   const [githubUrl, setGithubUrl] = useState("");
//   const [loading, setLoading] = useState(false);

//   async function importRepo() {
//     if (!name.trim() || !githubUrl.trim()) {
//       alert("Please fill all fields.");
//       return;
//     }

//     try {
//       setLoading(true);

//       await apiPost("/api/projects", {
//         name: name.trim(),
//         githubUrl: githubUrl.trim(),
//       });

//       setName("");
//       setGithubUrl("");

//       // Navigate without full page reload
//       router.push("/dashboard/projects");

//     } catch (err: any) {
//       alert(err?.message || "Failed to import repository.");
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <motion.section
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       className="relative overflow-hidden rounded-3xl border border-border bg-card/70 backdrop-blur-xl"
//     >
//       <div className="absolute inset-0 bg-gradient-to-br from-info/10 via-transparent to-cyan-500/5" />

//       <div className="relative p-8">
//         <div className="mb-8 flex items-center justify-between">
//           <div>
//             <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-info/20 bg-info/10 px-3 py-1 text-xs font-semibold text-info">
//               <Sparkles size={14} />
//               Repository Import
//             </div>

//             <h2 className="text-3xl font-bold">
//               Connect GitHub Repository
//             </h2>

//             <p className="mt-2 text-sm text-foreground/60">
//               Import a repository and generate AI-powered engineering insights.
//             </p>
//           </div>

//           <div className="hidden h-16 w-16 items-center justify-center rounded-2xl bg-info/10 text-info lg:flex">
//             <Globe size={30} />
//           </div>
//         </div>

//         <div className="grid gap-5">
//           <div>
//             <label className="mb-2 block text-sm font-medium">
//               Project Name
//             </label>

//             <input
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               placeholder="CodePulse AI"
//               className="w-full rounded-2xl border border-border bg-background px-5 py-4 outline-none transition focus:border-info"
//             />
//           </div>

//           <div>
//             <label className="mb-2 block text-sm font-medium">
//               GitHub Repository URL
//             </label>

//             <div className="relative">
//               <Globe
//                 size={18}
//                 className="absolute left-5 top-1/2 -translate-y-1/2 text-foreground/40"
//               />

//               <input
//                 value={githubUrl}
//                 onChange={(e) => setGithubUrl(e.target.value)}
//                 placeholder="https://github.com/user/repository"
//                 className="w-full rounded-2xl border border-border bg-background py-4 pl-14 pr-5 outline-none transition focus:border-info"
//               />
//             </div>
//           </div>

//           <motion.button
//             whileHover={{ scale: 1.02 }}
//             whileTap={{ scale: 0.98 }}
//             onClick={importRepo}
//             disabled={loading}
//             className="mt-2 inline-flex items-center justify-center gap-3 rounded-2xl bg-info px-6 py-4 font-semibold text-white shadow-lg shadow-info/20 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
//           >
//             {loading ? (
//               <>
//                 <Loader2 size={18} className="animate-spin" />
//                 Importing Repository...
//               </>
//             ) : (
//               <>
//                 <ArrowRight size={18} />
//                 Import Repository
//               </>
//             )}
//           </motion.button>
//         </div>
//       </div>
//     </motion.section>
//   );
// }

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Globe,
  Sparkles,
  ArrowRight,
  Loader2,
} from "lucide-react";

import { apiPost } from "@/lib/api";

export default function ImportRepository() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [githubUrl, setGithubUrl] = useState("");
  const [loading, setLoading] = useState(false);

  async function importRepo() {
    if (!name.trim() || !githubUrl.trim()) {
      toast.warning("Please fill all fields.");
      return;
    }

    try {
      setLoading(true);

      await apiPost("/api/projects", {
        name: name.trim(),
        githubUrl: githubUrl.trim(),
      });

      toast.success("Repository imported successfully");

      setName("");
      setGithubUrl("");

      // Navigate without full page reload
      router.push("/dashboard/projects");

    } catch (err: any) {
      toast.error(err?.message || "Failed to import repository.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-3xl border border-border bg-card/70 backdrop-blur-xl"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-info/10 via-transparent to-cyan-500/5" />

      <div className="relative p-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-info/20 bg-info/10 px-3 py-1 text-xs font-semibold text-info">
              <Sparkles size={14} />
              Repository Import
            </div>

            <h2 className="text-3xl font-bold">
              Connect GitHub Repository
            </h2>

            <p className="mt-2 text-sm text-foreground/60">
              Import a repository and generate AI-powered engineering insights.
            </p>
          </div>

          <div className="hidden h-16 w-16 items-center justify-center rounded-2xl bg-info/10 text-info lg:flex">
            <Globe size={30} />
          </div>
        </div>

        <div className="grid gap-5">
          <div>
            <label className="mb-2 block text-sm font-medium">
              Project Name
            </label>

            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="CodePulse AI"
              className="w-full rounded-2xl border border-border bg-background px-5 py-4 outline-none transition focus:border-info"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              GitHub Repository URL
            </label>

            <div className="relative">
              <Globe
                size={18}
                className="absolute left-5 top-1/2 -translate-y-1/2 text-foreground/40"
              />

              <input
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                placeholder="https://github.com/user/repository"
                className="w-full rounded-2xl border border-border bg-background py-4 pl-14 pr-5 outline-none transition focus:border-info"
              />
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={importRepo}
            disabled={loading}
            className="mt-2 inline-flex items-center justify-center gap-3 rounded-2xl bg-info px-6 py-4 font-semibold text-white shadow-lg shadow-info/20 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Importing Repository...
              </>
            ) : (
              <>
                <ArrowRight size={18} />
                Import Repository
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.section>
  );
}