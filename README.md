# semin.log

React + TypeScript + Vite로 만든 한국어 개인 블로그입니다.

## 기능

- 글 목록: 최신 글 하이라이트, 검색, 카테고리·태그 필터 (URL 쿼리 동기화)
- 글 상세: 본문 서식(제목·인용·목록·코드), 목차, 이전/다음 글, 링크 복사
- 소개 페이지, 404 페이지, 루트 `HydrateFallback` 로딩 화면
- 다크 모드·링크 복사: `loader`/`action`으로 상태 처리 (`<fetcher.Form>` 제출 후 로더 재검증), `useState`·`useEffect` 미사용
- `gh-pages` 배포를 위한 상대 경로(`base: "./"`) + 해시 라우팅

## 실행

```bash
npm install
npm run dev
```

```bash
npm run build
npm run lint
```

`git push` 시 `.husky/pre-push`가 빌드 후 `dist/`를 `gh-pages`에 배포합니다.

## 글 추가하기

`src/data/posts.ts`의 `POSTS` 배열에 새 글을 추가하면 됩니다. 배열 순서가 최신 글 순서이며, 본문은 `Block` 타입의 배열로 작성합니다.

```ts
{
  slug: "my-new-post",
  title: "새 글 제목",
  excerpt: "목록에 표시될 짧은 요약",
  date: "2026-12-27",
  category: "개발",
  tags: ["React", "기록"],
  readingMinutes: 3,
  content: [
    { type: "heading", text: "소제목" },
    { type: "paragraph", text: "본문 문장" },
  ],
}
```
