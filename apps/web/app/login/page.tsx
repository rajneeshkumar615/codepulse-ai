// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { apiPost } from "@/lib/api";
// import { saveToken } from "@/lib/auth";

// export default function LoginPage() {
//   const router = useRouter();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const [loading, setLoading] = useState(false);

//   async function login(e: React.FormEvent) {
//     e.preventDefault();

//     try {
//       setLoading(true);

// const res = await apiPost("/api/auth/login", {
//   email,
//   password,
// });
//       saveToken(res.data.token);

//       router.push("/dashboard");
//     } catch (err: any) {
//       alert(err.message);
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <main className="flex min-h-screen items-center justify-center">
//       <form
//         onSubmit={login}
//         className="w-full max-w-md rounded-xl border p-8 space-y-5"
//       >
//         <h1 className="text-3xl font-bold">
//           Login
//         </h1>

//         <input
//           className="w-full border rounded-lg p-3"
//           placeholder="Email"
//           value={email}
//           onChange={(e)=>setEmail(e.target.value)}
//         />

//         <input
//           className="w-full border rounded-lg p-3"
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e)=>setPassword(e.target.value)}
//         />

//         <button
//           className="w-full rounded-lg bg-black text-white p-3"
//           disabled={loading}
//         >
//           {loading ? "Logging in..." : "Login"}
//         </button>
//       </form>
//     </main>
//   );
// }

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { apiPost } from "@/lib/api";
import { saveToken } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  async function login(e: React.FormEvent) {
    e.preventDefault();

    try {
      setLoading(true);

const res = await apiPost("/api/auth/login", {
  email,
  password,
});
      saveToken(res.data.token);

      router.push("/dashboard");
    } catch (err: any) {
      toast.error(err.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center">
      <form
        onSubmit={login}
        className="w-full max-w-md rounded-xl border p-8 space-y-5"
      >
        <h1 className="text-3xl font-bold">
          Login
        </h1>

        <input
          className="w-full border rounded-lg p-3"
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          className="w-full border rounded-lg p-3"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button
          className="w-full rounded-lg bg-black text-white p-3"
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </main>
  );
}