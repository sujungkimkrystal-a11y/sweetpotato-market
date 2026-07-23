import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

// 로그아웃 처리 후 홈으로 돌려보냅니다.
export async function POST(request: Request) {
  const supabase = await createClient();
  await supabase.auth.signOut();
  return NextResponse.redirect(new URL("/", request.url), { status: 303 });
}
