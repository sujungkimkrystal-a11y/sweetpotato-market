"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const EMOJIS = ["🍠", "👕", "📱", "📚", "🪑", "🎮", "🍳", "🌱", "👟", "🎧"];

export default function NewProductForm({
  userId,
  sellerName,
}: {
  userId: string;
  sellerName: string;
}) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [emoji, setEmoji] = useState("🍠");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const supabase = createClient();
    const { data, error } = await supabase
      .from("products")
      .insert({
        user_id: userId,
        seller_name: sellerName,
        title,
        price: Number(price) || 0,
        location: location || null,
        description: description || null,
        emoji,
      })
      .select("id")
      .single();

    if (error || !data) {
      setError("등록에 실패했어요. 다시 시도해 주세요.");
      setLoading(false);
      return;
    }

    router.push(`/products/${data.id}`);
    router.refresh();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-potato/10 bg-white/80 p-6 shadow-sm"
    >
      {/* 사진 대신 이모지 선택 */}
      <label className="mb-1 block text-sm font-medium text-potato-dark">
        대표 그림
      </label>
      <div className="mb-4 flex flex-wrap gap-2">
        {EMOJIS.map((em) => (
          <button
            key={em}
            type="button"
            onClick={() => setEmoji(em)}
            className={`flex h-12 w-12 items-center justify-center rounded-xl border text-2xl transition-colors ${
              emoji === em
                ? "border-potato bg-potato/10"
                : "border-potato/15 bg-white hover:bg-potato/5"
            }`}
          >
            {em}
          </button>
        ))}
      </div>

      <label className="mb-1 block text-sm font-medium text-potato-dark">
        제목
      </label>
      <input
        type="text"
        required
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="예) 아기 고구마 인형 팝니다"
        className="mb-3 w-full rounded-lg border border-potato/20 bg-white px-3 py-2 outline-none focus:border-potato"
      />

      <label className="mb-1 block text-sm font-medium text-potato-dark">
        가격 (원)
      </label>
      <input
        type="number"
        min="0"
        required
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        placeholder="10000"
        className="mb-3 w-full rounded-lg border border-potato/20 bg-white px-3 py-2 outline-none focus:border-potato"
      />

      <label className="mb-1 block text-sm font-medium text-potato-dark">
        거래 동네
      </label>
      <input
        type="text"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        placeholder="예) 서울 강남구 역삼동"
        className="mb-3 w-full rounded-lg border border-potato/20 bg-white px-3 py-2 outline-none focus:border-potato"
      />

      <label className="mb-1 block text-sm font-medium text-potato-dark">
        자세한 설명
      </label>
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows={4}
        placeholder="물건 상태, 구입 시기 등을 적어주세요."
        className="mb-4 w-full resize-none rounded-lg border border-potato/20 bg-white px-3 py-2 outline-none focus:border-potato"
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
        {loading ? "등록 중..." : "작성 완료"}
      </button>
    </form>
  );
}
