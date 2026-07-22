// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { apiPost } from "@/lib/api";

// export default function RegisterPage() {
//   const router = useRouter();

//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const [loading, setLoading] = useState(false);

//   async function register(e: React.FormEvent) {
//     e.preventDefault();

//     try {
//       setLoading(true);
// console.log({
//   name,
//   email,
//   password,
// });
//       await apiPost("/api/auth/register", {
        
//         name,
//         email,
//         password,
//       });

//       alert("Registration successful!");

//       router.push("/login");
//     } catch (err: any) {
//       alert(err.message);
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <main className="flex min-h-screen items-center justify-center">
//       <form
//         onSubmit={register}
//         className="w-full max-w-md space-y-5 rounded-xl border p-8"
//       >
//         <h1 className="text-3xl font-bold">
//           Register
//         </h1>

//         <input
//           className="w-full rounded-lg border p-3"
//           placeholder="Full Name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//         />

//         <input
//           className="w-full rounded-lg border p-3"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />

//         <input
//           className="w-full rounded-lg border p-3"
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />

//         <button
//           className="w-full rounded-lg bg-black p-3 text-white"
//           disabled={loading}
//         >
//           {loading ? "Creating Account..." : "Register"}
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

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  async function register(e: React.FormEvent) {
    e.preventDefault();

    try {
      setLoading(true);
console.log({
  name,
  email,
  password,
});
      await apiPost("/api/auth/register", {
        
        name,
        email,
        password,
      });

      toast.success("Registration successful!");

      router.push("/login");
    } catch (err: any) {
      toast.error(err.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center">
      <form
        onSubmit={register}
        className="w-full max-w-md space-y-5 rounded-xl border p-8"
      >
        <h1 className="text-3xl font-bold">
          Register
        </h1>

        <input
          className="w-full rounded-lg border p-3"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="w-full rounded-lg border p-3"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full rounded-lg border p-3"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="w-full rounded-lg bg-black p-3 text-white"
          disabled={loading}
        >
          {loading ? "Creating Account..." : "Register"}
        </button>
      </form>
    </main>
  );
}