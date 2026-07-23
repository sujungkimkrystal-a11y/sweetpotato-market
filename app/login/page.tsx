"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Character from "@/components/Character";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError("이메일 또는 비밀번호가 올바르지 않아요.");
      setLoading(false);
      return;
    }

    router.push("/");
    router.refresh();
  }

  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col items-center justify-center px-4 py-10">
      <Link href="/" className="mb-4 flex flex-col items-center gap-2">
        <Character size={90} />
        <span className="text-2xl font-extrabold text-potato-dark">
          고구마마켓
        </span>
      </Link>

      <form
        onSubmit={handleSubmit}
        className="w-full rounded-2xl border border-potato/10 bg-white/80 p-6 shadow-sm"
      >
        <h1 className="mb-4 text-center text-lg font-bold text-potato-dark">
          로그인
        </h1>

        <label className="mb-1 block text-sm font-medium text-potato-dark">
          이메일
        </label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="hello@example.com"
          className="mb-3 w-full rounded-lg border border-potato/20 bg-white px-3 py-2 outline-none focus:border-potato"
        />

        <label className="mb-1 block text-sm font-medium text-potato-dark">
          비밀번호
        </label>
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="비밀번호"
          className="mb-4 w-full rounded-lg border border-potato/20 bg-white px-3 py-2 outline-none focus:border-potato"
        />

        {error && (
          <p className="mb-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-potato py-3 font-semibold text-white transition-colors hover:bg-potato-dark disabled:opacity-60"
        >
          {loading ? "로그인 중..." : "로그인"}
        </button>
      </form>

      <p className="mt-4 text-sm text-potato-dark/70">
        아직 회원이 아니신가요?{" "}
        <Link href="/signup" className="font-semibold text-potato underline">
          회원가입
        </Link>
      </p>
    </main>
  );
}
