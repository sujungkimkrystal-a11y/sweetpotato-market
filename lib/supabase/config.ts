// Supabase 공개 접속 정보.
// publishable(공개) 키와 URL은 브라우저에 노출되어도 되는 값이라 코드에 넣어도 안전합니다.
// 보안은 데이터베이스의 RLS 규칙(본인 글만 수정/삭제)이 담당합니다.
// 환경변수(.env.local 또는 Vercel)가 있으면 그 값을 우선 사용하고, 없으면 아래 기본값을 씁니다.
export const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ??
  "https://otmyuwjoagpkymcbuigv.supabase.co";

export const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  "sb_publishable_loyl9pk5jYQqQRUhCTyv4w_RwhBgdca";
