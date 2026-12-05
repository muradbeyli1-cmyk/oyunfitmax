import Link from "next/link";
import { redirect } from "next/navigation";
import AuthForm from "@/components/AuthForm";
import { getUser } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const metadata = { title: "Qeydiyyat – Oyunfit" };

export default async function RegisterPage() {
  if (await getUser()) redirect("/app");
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 p-4">
      <div className="w-full max-w-lg rounded-[2rem] bg-white p-8 shadow-2xl">
        <Link href="/" className="mb-5 flex items-center justify-center gap-2 text-3xl font-black text-indigo-600">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-2xl text-white">🧠</span>
          Oyunfit
        </Link>
        <h1 className="mb-1 text-center text-2xl font-black">Pulsuz qeydiyyat 🚀</h1>
        <p className="mb-6 text-center text-sm text-slate-500">Uşağın yaşı və cinsi normativin müəyyən edilməsi üçün lazımdır.</p>
        <AuthForm mode="register" />
      </div>
    </main>
  );
}
