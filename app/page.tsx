import Link from "next/link";
import Header from "@/components/Header";
import Character from "@/components/Character";
import { createClient } from "@/lib/supabase/server";

// 항상 최신 목록을 보여주기 위해 캐시하지 않습니다.
export const dynamic = "force-dynamic";

type Product = {
  id: string;
  title: string;
  price: number;
  location: string | null;
  seller_name: string | null;
  emoji: string | null;
  created_at: string;
};

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return "방금 전";
  if (m < 60) return `${m}분 전`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}시간 전`;
  const d = Math.floor(h / 24);
  return `${d}일 전`;
}

export default async function Home() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  const products = (data ?? []) as Product[];

  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-6">
        {/* 소개 배너 */}
        <section className="mb-6 flex items-center gap-4 rounded-2xl border border-potato/10 bg-white/70 p-5 shadow-sm">
          <Character size={80} />
          <div>
            <h1 className="text-lg font-extrabold text-potato-dark">
              우리 동네 중고 직거래, 고구마마켓
            </h1>
            <p className="mt-1 text-sm text-potato-dark/70">
              필요 없는 물건을 이웃과 나눠요 🍠
            </p>
          </div>
        </section>

        {products.length === 0 ? (
          <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-potato/25 bg-white/40 py-16 text-center">
            <Character size={110} />
            <p className="text-potato-dark/70">
              아직 등록된 물건이 없어요.
              <br />첫 번째 고구마가 되어보세요!
            </p>
            <Link
              href="/new"
              className="rounded-full bg-potato px-6 py-3 font-semibold text-white transition-colors hover:bg-potato-dark"
            >
              첫 물건 등록하기
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-potato/10 overflow-hidden rounded-2xl border border-potato/10 bg-white/70">
            {products.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/products/${p.id}`}
                  className="flex gap-3 p-4 transition-colors hover:bg-potato/5"
                >
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-cream text-4xl">
                    {p.emoji ?? "🍠"}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-potato-dark">
                      {p.title}
                    </p>
                    <p className="mt-0.5 text-xs text-potato-dark/60">
                      {p.location || "우리 동네"} · {timeAgo(p.created_at)}
                    </p>
                    <p className="mt-1 font-bold text-potato">
                      {p.price.toLocaleString()}원
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </main>

      <footer className="mx-auto w-full max-w-2xl px-4 py-8 text-center text-xs text-potato-dark/50">
        🍠 고구마마켓 · 개발 공부용 실습 프로젝트
      </footer>
    </>
  );
}
