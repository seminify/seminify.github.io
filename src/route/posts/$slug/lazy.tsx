import {
  Link,
  useFetcher,
  useLoaderData,
  useRevalidator,
  type ActionFunctionArgs,
  type LoaderFunctionArgs,
} from "react-router";
import {
  formatDate,
  getAdjacentPosts,
  getPost,
  type Block,
} from "../../../data/posts";

const COPIED_DURATION = 2000;

let copiedSlug: string | null = null;
let resetTimer: number | undefined;

const PostBody = ({ blocks }: { blocks: Block[] }) => (
  <div className="post-body">
    {blocks.map((block, index) => {
      switch (block.type) {
        case "heading":
          return (
            <h2 key={index} id={`section-${index}`}>
              {block.text}
            </h2>
          );
        case "paragraph":
          return <p key={index}>{block.text}</p>;
        case "quote":
          return (
            <blockquote key={index}>
              “{block.text}”{block.cite && <cite>— {block.cite}</cite>}
            </blockquote>
          );
        case "list": {
          const List = block.ordered ? "ol" : "ul";
          return (
            <List key={index}>
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex}>{item}</li>
              ))}
            </List>
          );
        }
        case "code":
          return (
            <pre key={index}>
              <code>{block.code}</code>
            </pre>
          );
      }
    })}
  </div>
);

export const loader = ({ params }: LoaderFunctionArgs) => ({
  post: getPost(params.slug ?? ""),
  copied: copiedSlug !== null && copiedSlug === params.slug,
});

export const action = async ({ params }: ActionFunctionArgs) => {
  const slug = params.slug ?? "";
  try {
    await navigator.clipboard.writeText(
      `${window.location.origin}/posts/${slug}`,
    );
    copiedSlug = slug;
  } catch {
    copiedSlug = null;
  }
  return null;
};

export const Component = () => {
  const { post, copied } = useLoaderData<typeof loader>();
  const fetcher = useFetcher();
  const revalidator = useRevalidator();

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-6">
        <p className="text-sm font-semibold text-accent">404</p>
        <h1 className="mt-3 text-2xl font-bold">글을 찾을 수 없어요</h1>
        <p className="mt-2 text-sm text-muted">
          주소가 바뀌었거나 아직 발행되지 않은 글일 수 있습니다.
        </p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 dark:text-[#0f1c1a]"
        >
          글 목록으로 돌아가기
        </Link>
      </div>
    );
  }

  const { previous, next } = getAdjacentPosts(post.slug);
  const headings = post.content
    .map((block, index) =>
      block.type === "heading"
        ? { id: `section-${index}`, text: block.text }
        : null,
    )
    .filter((item): item is { id: string; text: string } => item !== null);

  return (
    <article className="mx-auto max-w-3xl px-5 pt-12 sm:px-6 sm:pt-16">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-accent"
      >
        ← 글 목록
      </Link>

      <header className="mt-8 border-b border-line pb-9">
        <div className="flex flex-wrap items-center gap-2.5 text-xs text-muted">
          <Link
            to={`/?category=${encodeURIComponent(post.category)}`}
            className="rounded-full bg-accent-soft px-2.5 py-1 font-medium text-accent transition-opacity hover:opacity-80"
          >
            {post.category}
          </Link>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{post.readingMinutes}분 읽기</span>
        </div>

        <h1 className="mt-5 text-3xl font-bold tracking-tight leading-[1.35] sm:text-[2.25rem]">
          {post.title}
        </h1>
        <p className="mt-4 text-[1rem] leading-relaxed text-muted">
          {post.excerpt}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {post.tags.map((item) => (
              <Link
                key={item}
                to={`/?tag=${encodeURIComponent(item)}`}
                className="rounded-md bg-surface px-2 py-1 text-[11px] text-muted transition-colors hover:text-accent"
              >
                #{item}
              </Link>
            ))}
          </div>
          <fetcher.Form
            method="post"
            onSubmit={() => {
              window.clearTimeout(resetTimer);
              resetTimer = window.setTimeout(() => {
                copiedSlug = null;
                revalidator.revalidate();
              }, COPIED_DURATION);
            }}
          >
            <button
              type="submit"
              className="cursor-pointer text-xs text-muted transition-colors hover:text-accent"
            >
              {copied ? "링크 복사됨 ✓" : "링크 복사"}
            </button>
          </fetcher.Form>
        </div>
      </header>

      {headings.length >= 2 && (
        <nav
          aria-label="글 목차"
          className="mt-8 rounded-xl border border-line bg-surface px-5 py-4"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
            목차
          </p>
          <ul className="mt-3 space-y-1.5">
            {headings.map((heading) => (
              <li key={heading.id}>
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById(heading.id)
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="cursor-pointer text-left text-sm text-muted transition-colors hover:text-accent"
                >
                  {heading.text}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div className="mt-10">
        <PostBody blocks={post.content} />
      </div>

      <nav
        aria-label="이전 다음 글"
        className="mt-16 grid gap-3 border-t border-line pt-8 sm:grid-cols-2"
      >
        {previous ? (
          <Link
            to={`/posts/${previous.slug}`}
            className="group rounded-xl border border-line bg-surface p-5 transition-colors hover:border-accent/50"
          >
            <span className="text-[11px] text-muted">← 이전 글</span>
            <p className="mt-2 line-clamp-2 text-sm font-semibold leading-snug transition-colors group-hover:text-accent">
              {previous.title}
            </p>
          </Link>
        ) : (
          <div />
        )}
        {next && (
          <Link
            to={`/posts/${next.slug}`}
            className="group rounded-xl border border-line bg-surface p-5 text-right transition-colors hover:border-accent/50"
          >
            <span className="text-[11px] text-muted">다음 글 →</span>
            <p className="mt-2 line-clamp-2 text-sm font-semibold leading-snug transition-colors group-hover:text-accent">
              {next.title}
            </p>
          </Link>
        )}
      </nav>
    </article>
  );
};
