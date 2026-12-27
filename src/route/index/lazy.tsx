import { useMemo } from "react";
import { Link, useSearchParams } from "react-router";
import {
  CATEGORIES,
  formatDate,
  getAllTags,
  POSTS,
  type Post,
} from "../../data/posts";

const PostCard = ({
  post,
  featured = false,
}: {
  post: Post;
  featured?: boolean;
}) =>
  featured ? (
    <Link
      to={`/posts/${post.slug}`}
      className="group block overflow-hidden rounded-2xl border border-line bg-surface p-7 transition-all hover:border-accent/50 hover:shadow-[0_12px_36px_-20px_rgba(15,118,110,0.35)] sm:p-9"
    >
      <div className="flex flex-wrap items-center gap-2.5 text-xs text-muted">
        <span className="rounded-full bg-accent-soft px-2.5 py-1 font-medium text-accent">
          최신 글
        </span>
        <span>{post.category}</span>
        <span aria-hidden="true">·</span>
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span aria-hidden="true">·</span>
        <span>{post.readingMinutes}분 읽기</span>
      </div>

      <h2 className="mt-4 text-2xl font-bold tracking-tight leading-snug transition-colors group-hover:text-accent sm:text-[1.75rem]">
        {post.title}
      </h2>
      <p className="mt-3 line-clamp-2 text-[0.95rem] leading-relaxed text-muted">
        {post.excerpt}
      </p>

      <div className="mt-6 flex items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {post.tags.map((item) => (
            <span key={item} className="text-xs text-muted">
              #{item}
            </span>
          ))}
        </div>
        <span className="text-sm font-medium text-accent transition-transform group-hover:translate-x-1">
          읽기 →
        </span>
      </div>
    </Link>
  ) : (
    <Link
      to={`/posts/${post.slug}`}
      className="group block border-b border-line py-7 first:pt-0 last:border-b-0"
    >
      <div className="flex flex-wrap items-center gap-2.5 text-xs text-muted">
        <span className="font-medium text-accent">{post.category}</span>
        <span aria-hidden="true">·</span>
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span aria-hidden="true">·</span>
        <span>{post.readingMinutes}분 읽기</span>
      </div>

      <h3 className="mt-2.5 text-lg font-bold tracking-tight leading-snug transition-colors group-hover:text-accent sm:text-xl">
        {post.title}
      </h3>
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
        {post.excerpt}
      </p>

      <div className="mt-3.5 flex flex-wrap gap-1.5">
        {post.tags.map((item) => (
          <span
            key={item}
            className="rounded-md bg-surface px-2 py-0.5 text-[11px] text-muted"
          >
            #{item}
          </span>
        ))}
      </div>
    </Link>
  );

export const Component = () => {
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const category = params.get("category") ?? "";
  const tag = params.get("tag") ?? "";

  const tags = useMemo(() => getAllTags(), []);
  const isFiltering = Boolean(query.trim() || category || tag);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return POSTS.filter((item) => {
      if (category && item.category !== category) return false;
      if (tag && !item.tags.includes(tag)) return false;
      if (!normalized) return true;
      return (
        item.title.toLowerCase().includes(normalized) ||
        item.excerpt.toLowerCase().includes(normalized) ||
        item.tags.some((name) => name.toLowerCase().includes(normalized)) ||
        item.category.toLowerCase().includes(normalized)
      );
    });
  }, [query, category, tag]);

  const setFilter = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const filterButtonClass = (active: boolean) =>
    `cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
      active
        ? "bg-ink text-paper"
        : "border border-line bg-surface text-muted hover:border-accent hover:text-accent"
    }`;

  return (
    <div className="mx-auto max-w-3xl px-5 pt-14 sm:px-6 sm:pt-20">
      <section>
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          기록하는 개발자의 블로그
        </span>
        <h1 className="mt-5 text-3xl font-bold tracking-tight leading-[1.35] sm:text-[2.5rem]">
          생각을 기록하고,
          <br />
          천천히 다듬어 남깁니다.
        </h1>
        <p className="mt-5 max-w-xl text-[0.975rem] leading-relaxed text-muted">
          개발하면서 배운 것들, 읽은 책의 문장, 걷다가 마주친 작은 장면들.
          완성된 답보다 그 지까지의 흔적을 담아 둡니다.
        </p>
        <div className="mt-7 flex items-center gap-6 text-xs text-muted">
          <span>
            <strong className="mr-1 font-semibold text-ink">
              {POSTS.length}
            </strong>
            개의 글
          </span>
          <span className="h-3 w-px bg-line" />
          <span>
            <strong className="mr-1 font-semibold text-ink">
              {CATEGORIES.length}
            </strong>
            개의 카테고리
          </span>
          <span className="h-3 w-px bg-line" />
          <span>
            <strong className="mr-1 font-semibold text-ink">
              {tags.length}
            </strong>
            개의 태그
          </span>
        </div>
      </section>

      {!isFiltering && (
        <section className="mt-14">
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            가장 최근에 쓴 글
          </h2>
          <PostCard post={POSTS[0]} featured />
        </section>
      )}

      <section className="mt-16">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-xl font-bold tracking-tight">
            {isFiltering ? "검색 결과" : "모든 글"}
          </h2>
          <span className="text-xs text-muted">{filtered.length}편</span>
        </div>

        <div className="mt-6 flex flex-col gap-4">
          <div className="relative">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(event) => setFilter("q", event.target.value)}
              placeholder="제목, 내용, 태그로 검색하기"
              aria-label="글 검색"
              className="w-full rounded-xl border border-line bg-surface py-2.5 pr-4 pl-10 text-sm text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-accent"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setFilter("category", "")}
              className={filterButtonClass(!category)}
            >
              전체
            </button>
            {CATEGORIES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() =>
                  setFilter("category", category === item ? "" : item)
                }
                className={filterButtonClass(category === item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {tags.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter("tag", tag === item ? "" : item)}
                className={`cursor-pointer rounded-md px-2 py-1 text-[11px] transition-colors ${
                  tag === item
                    ? "bg-accent-soft font-semibold text-accent"
                    : "text-muted hover:text-accent"
                }`}
              >
                #{item}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8">
          {filtered.length > 0 ? (
            filtered.map((item) => <PostCard key={item.slug} post={item} />)
          ) : (
            <div className="rounded-2xl border border-dashed border-line px-6 py-14 text-center">
              <p className="text-sm font-medium text-ink">
                조건에 맞는 글이 없어요.
              </p>
              <p className="mt-1.5 text-xs text-muted">
                다른 단어로 검색하거나 필터를 초기화해 보세요.
              </p>
              <button
                type="button"
                onClick={() => setParams({}, { replace: true })}
                className="mt-5 cursor-pointer rounded-full bg-accent px-4 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90 dark:text-[#0f1c1a]"
              >
                필터 초기화
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
