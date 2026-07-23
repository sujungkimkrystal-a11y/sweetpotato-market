import Link from "next/link";
import Character from "@/components/Character";
import { createClient } from "@/lib/supabase/server";

export default async function Header() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const nickname = user?.user_metadata?.nickname as string | undefined;

  return (
    <header className="sticky top-0 z-20 border-b border-potato/15 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <Character size={38} />
          <span className="text-xl font-extrabold text-potato-dark">
            고구마마켓
          </span>
        </Link>

        <nav className="flex items-center gap-2 text-sm">
          {user ? (
            <>
              <span className="hidden text-potato-dark/70 sm:inline">
                {nickname ?? user.email} 님
              </span>
              <Link
                href="/new"
                className="rounded-full bg-potato px-4 py-2 font-semibold text-white transition-colors hover:bg-potato-dark"
              >
                + 글쓰기
              </Link>
              <form action="/auth/signout" method="post">
                <button className="rounded-full px-3 py-2 text-potato-dark/70 transition-colors hover:text-potato-dark">
                  로그아웃
                </button>
              </form>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-full px-3 py-2 text-potato-dark transition-colors hover:bg-potato/10"
              >
                로그인
              </Link>
              <Link
                href="/signup"
                className="rounded-full bg-potato px-4 py-2 font-semibold text-white transition-colors hover:bg-potato-dark"
              >
                회원가입
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
