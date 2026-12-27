import { Link } from "react-router";
import { CATEGORIES, POSTS } from "../../data/posts";

const interests = [
  {
    title: "프론트엔드 개발",
    description:
      "React, TypeScript, 그리고 사용자가 편안하게 느끼는 인터페이스에 관심이 많습니다.",
  },
  {
    title: "기록과 글쓰기",
    description:
      "배운 것을 정리하고, 시간이 지나도 다시 꺼내 읽을 수 있는 문장으로 남기려 합니다.",
  },
  {
    title: "천천히 걷기",
    description:
      "목적지 없는 산책과 비수기의 여행에서 오히려 선명한 장면을 만나곤 합니다.",
  },
];

export const Component = () => {
  return (
    <div className="mx-auto max-w-3xl px-5 pt-14 sm:px-6 sm:pt-20">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
        About
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
        안녕하세요, semin입니다.
      </h1>

      <section className="mt-10 flex flex-col gap-6 rounded-2xl border border-line bg-surface p-7 sm:flex-row sm:items-center sm:p-8">
        <div
          aria-hidden="true"
          className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-2xl font-bold text-accent"
        >
          s.
        </div>
        <div className="space-y-2.5 text-[0.95rem] leading-relaxed text-muted">
          <p>
            코드를 쓰고, 글을 쓰고, 가끔은 사진 없이 산책을 기록합니다. 이곳은
            제가 배운 것과 느낀 것을 오래 보관하기 위한 작은 서랍입니다.
          </p>
          <p>
            완벽한 튜토리얼보다 삽질의 흔적이, 멋진 결론보다 그 결론에
            이르기까지 맴돌았던 생각이 남기를 바랍니다.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-lg font-bold tracking-tight">관심사</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {interests.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-line bg-surface p-5"
            >
              <h3 className="text-sm font-semibold">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-lg font-bold tracking-tight">카테고리</h2>
        <div className="mt-5 flex flex-wrap gap-2.5">
          {CATEGORIES.map((category) => {
            const count = POSTS.filter(
              (post) => post.category === category,
            ).length;
            return (
              <Link
                key={category}
                to={`/?category=${encodeURIComponent(category)}`}
                className="rounded-full border border-line bg-surface px-4 py-2 text-xs text-muted transition-colors hover:border-accent hover:text-accent"
              >
                {category} <span className="ml-1 text-accent">{count}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mt-14 rounded-2xl border border-line bg-surface p-7">
        <h2 className="text-base font-bold tracking-tight">연락 &amp; 링크</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          글에 대한 생각이나 이야기하고 싶은 주제가 있다면 언제든 편하게 연락해
          주세요.
        </p>
        <div className="mt-5 flex flex-wrap gap-2.5">
          <a
            href="mailto:seminify@gmail.com"
            className="rounded-full bg-accent px-4 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90 dark:text-[#0f1c1a]"
          >
            이메일 보내기
          </a>
          <a
            href="https://github.com/seminify"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-line px-4 py-2 text-xs font-medium text-muted transition-colors hover:border-accent hover:text-accent"
          >
            GitHub ↗
          </a>
        </div>
      </section>
    </div>
  );
};
