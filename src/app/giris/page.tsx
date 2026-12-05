import Link from "next/link";
import { redirect } from "next/navigation";
import AuthForm from "@/components/AuthForm";
import { getUser } from "@/lib/auth";
import { ensureSeed } from "@/lib/data";

export const dynamic = "force-dynamic";
export const metadata = { title: "Giriş – Oyunfit" };

export default async function LoginPage() {
  await ensureSeed();
  if (await getUser()) redirect("/app");
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 p-4">
      <div className="w-full max-w-md rounded-[2rem] bg-white p-8 shadow-2xl">
        <Link href="/" className="mb-5 flex items-center justify-center gap-2 text-3xl font-black text-indigo-600">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-2xl text-white">🧠</span>
          Oyunfit
        </Link>
        <h1 className="mb-1 text-center text-2xl font-black">Xoş gəldin! 👋</h1>
        <p className="mb-6 text-center text-sm text-slate-500">Proqrama daxil olmaq üçün hesabına giriş et.</p>
        <AuthForm mode="login" />
        <div className="mt-5 rounded-2xl bg-amber-50 p-3 text-center text-xs text-amber-800">
          <b>Demo giriş:</b> admin@oyunfit.az / admin1234
        </div>
      </div>
    </main>
  );
}
