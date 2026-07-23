# 🍠 고구마마켓 (Sweetpotato Market)

당근마켓을 참고해 만든 **개발 공부용** 중고 직거래 마켓입니다.
밀짚모자를 쓰고 삼지창을 든 고구마가 마스코트예요!

## ✨ 기능

- 회원가입 / 로그인 (Supabase 인증)
- 중고 물품 등록 · 목록 · 상세 보기
- 내 물건 삭제
- 반응형 디자인 + 고구마 마스코트 캐릭터

## 🛠 사용 기술

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS 4** (디자인)
- **Supabase** (회원가입 · 데이터베이스)
- **Vercel** (배포)

## 🚀 내 컴퓨터에서 실행하기

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000` 접속.

## 🔑 환경 변수 (.env.local)

프로젝트 폴더에 `.env.local` 파일을 만들고 아래 두 줄을 넣어주세요.

```
NEXT_PUBLIC_SUPABASE_URL=여기에_Supabase_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=여기에_Supabase_공개키
```

## 📁 폴더 구조

```
app/                    화면(페이지)들
 ├─ page.tsx            홈: 물품 목록
 ├─ login/              로그인
 ├─ signup/             회원가입
 ├─ new/                물품 등록
 └─ products/[id]/      물품 상세
components/
 ├─ Character.tsx       고구마 마스코트 (SVG)
 └─ Header.tsx          상단 메뉴
lib/supabase/           Supabase 연결 설정
```

---

개발 공부용 실습 프로젝트 · Made with 🍠
