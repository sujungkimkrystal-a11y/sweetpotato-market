import { redirect } from "next/navigation";
import Header from "@/components/Header";
import { createClient } from "@/lib/supabase/server";
import NewProductForm from "./new-product-form";

export default async function NewPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // 로그인하지 않았으면 로그인 화면으로 보냅니다.
  if (!user) {
    redirect("/login");
  }

  const sellerName =
    (user.user_metadata?.nickname as string) ?? user.email ?? "고구마";

  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-lg flex-1 px-4 py-6">
        <h1 className="mb-5 text-xl font-extrabold text-potato-dark">
          내 물건 팔기
        </h1>
        <NewProductForm userId={user.id} sellerName={sellerName} />
      </main>
    </>
  );
}
