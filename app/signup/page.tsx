"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Character from "@/components/Character";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
  const router = useRouter();
  const [nickname, setNickname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [checkEmail, setCheckEmail] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (password.length < 6) {
      setError("비밀번호는 6자 이상이어야 해요.");
      setLoading(false);
      return;
    }

    const supabase = createClient();
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { nickname } },
    });

    if (error) {
      setError(
        error.message.includes("already")
          ? "이미 가입된 이메일이에요."
          : "회원가입에 실패했어요. 다시 시도해 주세요.",
      );
      setLoading(false);
      return;
    }

    // 세션이 있으면 바로 로그인된 상태 → 홈으로
    if (data.session) {
      router.push("/");
      router.refresh();
      return;
    }

    // 이메일 확인이 필요한 경우
    setCheckEmail(true);
    setLoading(false);
  }

  if (checkEmail) {
    return (
      <main className="mx-auto flex w-full max-w-sm flex-1 flex-col items-center justify-center gap-4 px-4 py-10 text-center">
        <Character size={100} />
        <h1 className="text-lg font-bold text-potato-dark">
          가입 확인 메일을 보냈어요!
        </h1>
        <p className="text-sm text-potato-dark/70">
          <span className="font-semibold">{email}</span> 로 보낸 메일의 링크를
          누르면 가입이 완료돼요. 그 다음 로그인해 주세요.
        </p>
        <Link
          href="/login"
          className="mt-2 rounded-full bg-potato px-6 py-3 font-semibold text-white hover:bg-potato-dark"
        >
          로그인하러 가기
        </Link>
      </main>
    );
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
          회원가입
        </h1>

        <label className="mb-1 block text-sm font-medium text-potato-dark">
          닉네임
        </label>
        <input
          type="text"
          required
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          placeholder="고구마러버"
          className="mb-3 w-full rounded-lg border border-potato/20 bg-white px-3 py-2 outline-none focus:border-potato"
        />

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
          placeholder="6자 이상"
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
          {loading ? "가입 중..." : "회원가입"}
        </button>
      </form>

      <p className="mt-4 text-sm text-potato-dark/70">
        이미 회원이신가요?{" "}
        <Link href="/login" className="font-semibold text-potato underline">
          로그인
        </Link>
      </p>
    </main>
  );
}
