import { Link } from "react-router";

export const Component = () => (
  <div className="mx-auto max-w-3xl px-5 py-28 text-center sm:px-6">
    <p className="text-sm font-semibold tracking-widest text-accent">404</p>
    <h1 className="mt-4 text-3xl font-bold tracking-tight">
      페이지를 찾을 수 없어요
    </h1>
    <p className="mt-3 text-sm text-muted">
      요청하신 주소는 존재하지 않거나 이동되었습니다.
    </p>
    <Link
      to="/"
      className="mt-8 inline-block rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 dark:text-[#0f1c1a]"
    >
      홈으로 돌아가기
    </Link>
  </div>
);
