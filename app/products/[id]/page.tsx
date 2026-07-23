import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import { createClient } from "@/lib/supabase/server";
import DeleteButton from "./delete-button";

export const dynamic = "force-dynamic";

type Product = {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  price: number;
  location: string | null;
  seller_name: string | null;
  emoji: string | null;
  created_at: string;
};

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .single();

  if (!data) {
    notFound();
  }

  const product = data as Product;
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const isOwner = user?.id === product.user_id;

  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-lg flex-1 px-4 py-6">
        <Link
          href="/"
          className="mb-4 inline-block text-sm text-potato-dark/60 hover:text-potato-dark"
        >
          ← 목록으로
        </Link>

        <div className="overflow-hidden rounded-2xl border border-potato/10 bg-white/80 shadow-sm">
          <div className="flex h-56 items-center justify-center bg-cream text-8xl">
            {product.emoji ?? "🍠"}
          </div>

          <div className="p-6">
            <h1 className="text-xl font-extrabold text-potato-dark">
              {product.title}
            </h1>
            <p className="mt-1 text-2xl font-bold text-potato">
              {product.price.toLocaleString()}원
            </p>
            <p className="mt-2 text-sm text-potato-dark/60">
              판매자 {product.seller_name ?? "고구마"} ·{" "}
              {product.location || "우리 동네"}
            </p>

            {product.description && (
              <p className="mt-4 whitespace-pre-wrap leading-relaxed text-potato-dark/90">
                {product.description}
              </p>
            )}

            {isOwner && (
              <div className="mt-6 border-t border-potato/10 pt-4">
                <DeleteButton id={product.id} />
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
