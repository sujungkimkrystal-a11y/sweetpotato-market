import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// 서버(우리 컴퓨터/버셀)에서 Supabase에 연결할 때 쓰는 함수
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // 서버 컴포넌트에서 호출되면 여기서 막히는데, middleware가 대신 처리하므로 무시해도 됩니다.
          }
        },
      },
    },
  );
}
