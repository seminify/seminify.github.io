export const CATEGORIES = ["개발", "에세이", "독서", "여행"] as const;

export type Category = (typeof CATEGORIES)[number];

export type Block =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "quote"; text: string; cite?: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "code"; language: string; code: string };

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: Category;
  tags: string[];
  readingMinutes: number;
  content: Block[];
}

export const POSTS: Post[] = [
  {
    slug: "writing-as-a-way-to-think",
    title: "글쓰기는 생각을 정리하는 가장 느린 도구",
    excerpt:
      "머릿속에서 맴도는 문장들을 종이에 옮기는 순간, 비로소 문장이 문장이 된다. 기록을 습관으로 만들기 위해 다시 시작한 이야기.",
    date: "2026-12-20",
    category: "에세이",
    tags: ["기록", "글쓰기", "습관"],
    readingMinutes: 4,
    content: [
      {
        type: "paragraph",
        text: "머릿속에선 늘 완벽한 문장이 떠오른다. 그러다 막상 커서를 깜빡이는 화면 앞에 앉으면, 그 문장은 어디로 사라져 버린다. 생각은 유려한데 표현이 따라가지 못하는 이 간극이 글쓰기를 미루게 만드는 가장 큰 이유인지도 모른다.",
      },
      {
        type: "paragraph",
        text: "그래서 요즘은 잘 쓰려고 하지 않는다. 대신 오늘 떠오른 생각 하나를 가능한 한 짧게, 그러나 솔직하게 적어 둔다. 문장이 서툴러도 괜찮다. 나중에 다시 읽었을 때 그날의 공기가 조금이라도 남아 있으면 충분하다.",
      },
      { type: "heading", text: "천천히 쓰는 이유" },
      {
        type: "paragraph",
        text: "빠르게 요약하고 빠르게 소비하는 시대에, 글을 천천히 쓰는 일은 사치처럼 느껴지기도 한다. 하지만 생각을 문장으로 옮기는 데 드는 그 약간의 마찰이 오히려 생각을 단단하게 만든다. 막연했던 감정에 이름을 붙이고, 근거 없던 판단에 조건을 달아 주는 과정이기 때문이다.",
      },
      {
        type: "quote",
        text: "쓰는 동안에만 우리는 자기 생각을 처음으로 마주한다.",
        cite: "어느 오후의 메모에서",
      },
      { type: "heading", text: "작게 유지하는 규칙" },
      {
        type: "list",
        items: [
          "하루에 한 문장만 남기기. 길게 쓰려는 욕심을 버린다.",
          "퇴고는 다음 날로 미루기. 쓴 날의 나와 읽는 날의 나를 구분한다.",
          "발행 여부와 상관없이 일단 파일에 저장하기.",
        ],
      },
      {
        type: "paragraph",
        text: "이 블로그도 같은 마음으로 시작했다. 완성된 결론보다, 결론에 도달하기까지의 흔적을 남기고 싶다. 누군가에겐 별것 아닌 기록이지만, 나에게는 생각이 자란 자리이니까.",
      },
    ],
  },
  {
    slug: "react-compiler-first-impression",
    title: "React Compiler를 처음 써보며 달라진 점",
    excerpt:
      "useMemo와 useCallback을 지우면서 오히려 코드가 더 읽기 쉬워졌다. 컴파일러가 가져다준 변화와 아직 조심할 부분을 정리했다.",
    date: "2026-12-14",
    category: "개발",
    tags: ["React", "프론트엔드", "성능"],
    readingMinutes: 6,
    content: [
      {
        type: "paragraph",
        text: "오래도록 리액트를 작성해 오면서 메모이제이션은 거의 습관처럼 붙여 왔다. 배열을 필터링하면 useMemo, 자식에게 넘기는 함수면 useCallback. 그런데 프로젝트에 React Compiler를 켜고 나서 가장 먼저 한 일은 그 수많은 훅을 지우는 것이었다.",
      },
      { type: "heading", text: "의도가 드러나는 코드" },
      {
        type: "paragraph",
        text: "컴파일러는 컴포넌트를 분석해 값이 실제로 바뀌었을 때만 다시 계산하도록 자동으로 캐시한다. 덕분에 코드에는 '무엇을 화면에 보여줄지'만 남는다. 최적화 때문에 원래 로직이 세 조각으로 흩어져 있던 부분이 다시 하나의 흐름으로 이어졌다.",
      },
      {
        type: "code",
        language: "tsx",
        code: `const PostList = ({ posts, query }: Props) => {
  const visible = posts.filter((post) =>
    post.title.toLowerCase().includes(query.toLowerCase()),
  );

  return visible.map((post) => <PostCard key={post.slug} post={post} />);
};`,
      },
      { type: "heading", text: "여전히 신경 써야 할 것" },
      {
        type: "paragraph",
        text: "만능은 아니다. 외부 라이브러리로 넘어가는 객체의 참조 동일성에 의존하거나, 렌더 중간에 ref를 읽고 쓰는 패턴은 여전히 조심해야 한다. 특히 규칙 위반은 빌드 시점에 드러나므로, 도입 초기에는 경고를 하나씩 확인하며 고치는 편이 안전했다.",
      },
      {
        type: "list",
        items: [
          "렌더 중에 props나 state를 직접 변형하지 않는다.",
          "useEffect의 의존성 배열을 근거 없이 생략하지 않는다.",
          "성능 측정 없이 최적화를 추가하지 않는다.",
        ],
      },
      {
        type: "paragraph",
        text: "결국 큰 변화는 '더 똑똑해진 리액트'보다, 개발자가 성능보다 가독성을 먼저 떠올릴 수 있게 된다는 점에 있었다.",
      },
    ],
  },
  {
    slug: "walking-without-a-destination",
    title: "목적지 없는 산책이 주는 것",
    excerpt:
      "오늘은 걸을 방향만 정하고 나왔다. 지도를 끄고 골목을 돌다 보니, 익숙한 동네가 조금 낯설게 느껴졌다.",
    date: "2026-12-06",
    category: "에세이",
    tags: ["산책", "일상", "기록"],
    readingMinutes: 3,
    content: [
      {
        type: "paragraph",
        text: "평소엔 늘 목적이 있었다. 편의점까지, 역까지, 약속 장소까지. 걸음은 항상 어딘가로 향했고, 풍경은 지나치는 배경에 불과했다.",
      },
      {
        type: "paragraph",
        text: "그래서 어제는 일부러 지도를 켜지 않았다. 신호등이 초록으로 바뀌면 직진하기로만 정하고, 그 외의 선택은 모두 발에 맡겼다. 한 번도 들어 보지 못한 골목에서 오래된 철판 간판을 발견했고, 담장 너머로 겨울 햇살이 대각선으로 떨어지는 걸 한참 바라봤다.",
      },
      {
        type: "quote",
        text: "길을 잃을 때비로소 주변이 보인다.",
      },
      {
        type: "paragraph",
        text: "돌아와서도 특별한 일이 있었던 건 아니다. 다만 머릿속에서 계속 돌던 몇 가지 생각이 조용히 자리를 내어 준 느낌이었다. 답을 찾으려 앉아 있는 대신, 조금 걷는 편이 더 잘 풀릴 때가 있다.",
      },
    ],
  },
  {
    slug: "notes-on-readable-code",
    title: "읽기 좋은 코드란 무엇인가",
    excerpt:
      "새로 짠 코드보다 두 달 뒤의 나에게 다시 읽히는 코드가 더 어렵다. 이름, 경계, 그리고 불필요한 추상화에 대해 다시 생각했다.",
    date: "2026-11-28",
    category: "개발",
    tags: ["개발", "코드품질", "회고"],
    readingMinutes: 5,
    content: [
      {
        type: "paragraph",
        text: "코드를 작성할 때 나는 종종 '나중에 정리하자'고 말한다. 문제는 그 나중이 대개 두 달 뒤의 나라는 점이다. 그때의 나는 지금의 맥락을 거의 다 잊어버린 상태로, 이름만 남은 함수 앞에 서 있게 된다.",
      },
      { type: "heading", text: "이름은 가장 싼 문서" },
      {
        type: "paragraph",
        text: "주석을 한 줄 달기 전에 변수 이름을 한 번 더 고민하는 편이 낫다. `data` 대신 `publishedPosts`, `handleClick` 대신 `submitComment`처럼 역할이 드러나는 이름은 그 자체로 동작을 설명한다.",
      },
      { type: "heading", text: "추상화는 비용이다" },
      {
        type: "paragraph",
        text: "반복이 두 번 보일 때 바로 일반화하고 싶어지지만, 세 번쯤 기다려 보면 각 반복이 사실은 다른 이유로 닮아 있었다는 걸 알게 된다. 성급한 공통화는 코드를 줄이는 대신 이해해야 할 층을 하나 더 만든다.",
      },
      {
        type: "quote",
        text: "코드는 컴퓨터가 실행하지만, 사람이 읽는다.",
      },
      {
        type: "paragraph",
        text: "결국 읽기 좋은 코드는 특별한 기법의 문제가 아니라, 다음에 이 파일을 열 사람을 얼마나 배려했는지의 문제인 것 같다.",
      },
    ],
  },
  {
    slug: "books-i-revisited-this-year",
    title: "올해 다시 꺼내 읽은 책 세 권",
    excerpt:
      "처음 읽었을 때 놓쳤던 문장들이, 몇 년이 지나 다시 펼치니 조금 다르게 읽혔다. 책이 달라진 게 아니라 내가 달라졌기 때문이다.",
    date: "2026-11-15",
    category: "독서",
    tags: ["독서", "책", "회고"],
    readingMinutes: 4,
    content: [
      {
        type: "paragraph",
        text: "예전엔 책을 한 번 읽고 나면 끝이라고 생각했다. 밑줄은 그어 두되 다시 펼칠 일은 거의 없었다. 올해는 일부러 몇 권을 다시 꺼냈고, 같은 페이지에서 전혀 다른 문장에 멈춰 섰다.",
      },
      { type: "heading", text: "달라진 독법" },
      {
        type: "list",
        ordered: true,
        items: [
          "처음엔 인상 깊었던 문장만 표시했고, 두 번째엔 의문이 남은 문장을 표시했다.",
          "밑줄 옆에 그때의 생각을 한 줄 덧붙여 두었다.",
          "책을 덮고 나서 가장 오래 남은 문장 하나만 메모했다.",
        ],
      },
      {
        type: "paragraph",
        text: "재독의 재미는 정답을 확인하는 게 아니라, 예전의 내가 무엇을 놓쳤는지 발견하는 데 있다. 같은 문장이 나이와 상황에 따라 조금씩 다른 무게로 내려앉는다는 사실이 오히려 반가웠다.",
      },
      {
        type: "paragraph",
        text: "올해 남긴 메모 중 하나: 읽는 속도를 늦추면, 책이 내게 먼저 말을 걸어온다.",
      },
    ],
  },
  {
    slug: "busan-in-the-off-season",
    title: "비수기의 부산, 바람만 따라 걸은 하루",
    excerpt:
      "사람이 적은 계절의 바다는 조용했다. 유명한 곳을 지나쳐 오래된 골목과 철길을 따라 걷고, 따뜻한 국물 한 그릇으로 하루를 마무리했다.",
    date: "2026-10-30",
    category: "여행",
    tags: ["여행", "부산", "산책"],
    readingMinutes: 5,
    content: [
      {
        type: "paragraph",
        text: "성수기의 부산은 활기로 가득하지만, 겨울이 가까워진 어느 평일의 바다는 조금 다른 얼굴이었다. 해변엔 바람 소리만 남았고, 멀리 파도가 부서지는 소리가 간간이 들렸다.",
      },
      { type: "heading", text: "계획을 한 줄만 적었다" },
      {
        type: "paragraph",
        text: "이번 여행의 유일한 계획은 '바다가 보이는 길로 걷기'였다. 유명한 카페나 전망대는 지나치고, 오래된 시장 골목과 폐역 근처의 철길을 따라 걸었다. 낡은 간판과 지나가는 전동차 소리가 오히려 그날의 가장 선명한 기억으로 남았다.",
      },
      {
        type: "quote",
        text: "여행은 장소를 수집하는 일이 아니라, 그 장소의 속도를 잠시 빌려 오는 일인지도 모른다.",
      },
      {
        type: "paragraph",
        text: "저녁엔 작은 분식집에서 따뜻한 국물을 마셨다. 관광지보다 조금 느리고, 조금 소박했지만 하루의 온도가 딱 맞았다. 다음에 또 올 때는 또 다른 골목을 걷고 싶다.",
      },
    ],
  },
  {
    slug: "small-tools-big-habits",
    title: "작은 도구 하나로 습관이 바뀐 이야기",
    excerpt:
      "거창한 시스템을 만들기보다, 하루에 한 번 열게 되는 아주 작은 도구 하나가 오히려 오래 남았다.",
    date: "2026-10-12",
    category: "개발",
    tags: ["도구", "습관", "생산성"],
    readingMinutes: 4,
    content: [
      {
        type: "paragraph",
        text: "한동안 할 일 앱을 바꾸는 게 취미처럼 되어 버렸다. 더 예쁜 인터페이스, 더 많은 기능, 더 정교한 분류 체계. 그런데 정작 며칠 지나면 모두 손에서 멀어졌다.",
      },
      {
        type: "paragraph",
        text: "지금은 텍스트 파일 하나만 쓴다. 오늘 할 일 세 줄, 끝난 일 한 줄, 내일로 넘긴 일 한 줄. 형식이 없으니 꾸밀 것도 없고, 열기 귀찮을 이유도 없다.",
      },
      { type: "heading", text: "마찰을 줄이는 것이 핵심" },
      {
        type: "list",
        items: [
          "실행까지 클릭 두 번 이하로 두기.",
          "분류는 나중에 하기. 기록하는 순간엔 적는 일만 한다.",
          "빈 칸이 생겨도 채우려 하지 않기.",
        ],
      },
      {
        type: "paragraph",
        text: "습관을 지키는 비결은 의지력이 아니라 시작의 비용이라는 걸, 작은 도구 하나가 가르쳐 주었다.",
      },
    ],
  },
  {
    slug: "a-slow-morning-routine",
    title: "조금 늦게 시작하는 아침",
    excerpt:
      "알람을 30분 앞당기는 대신, 첫 한 시간의 순서를 바꿨다. 화면보다 창문을 먼저 열고, 커피를 천천히 내리는 것부터.",
    date: "2026-09-24",
    category: "에세이",
    tags: ["일상", "습관", "기록"],
    readingMinutes: 3,
    content: [
      {
        type: "paragraph",
        text: "예전의 아침은 늘 급했다. 눈을 뜨자마자 휴대폰을 집어 들고, 밀린 알림을 훑고, 커피를 한 손에 들고 책상으로 향했다. 하루가 시작되기도 전에 이미 뒤처진 기분이 들었다.",
      },
      {
        type: "paragraph",
        text: "그래서 시간을 더 벌려는 대신 순서만 바꿔 보았다. 일어나면 먼저 창문을 열고, 물 한 잔을 마신 뒤, 커피를 내리는 동안 아무것도 하지 않는다. 단 20분이지만 그 짧은 공백이 하루의 톤을 정해 준다.",
      },
      {
        type: "quote",
        text: "하루의 첫 문장을 누가 쓰는지가 그 하루의 분위기를 정한다.",
      },
      {
        type: "paragraph",
        text: "조금 늦게 시작해도, 덜 서두르면 오히려 더 멀리 간다. 요즘은 그 문장을 믿고 있다.",
      },
    ],
  },
];

export const formatDate = (date: string): string => {
  const [year, month, day] = date.split("-");
  return `${year}. ${month}. ${day}.`;
};

export const getAllTags = (): string[] => {
  const counts = new Map<string, number>();
  for (const post of POSTS) {
    for (const tag of post.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "ko"))
    .map(([tag]) => tag);
};

export const getPost = (slug: string): Post | undefined =>
  POSTS.find((item) => item.slug === slug);

export const getAdjacentPosts = (
  slug: string,
): { previous?: Post; next?: Post } => {
  const index = POSTS.findIndex((item) => item.slug === slug);
  if (index === -1) return {};
  return {
    previous: POSTS[index + 1],
    next: POSTS[index - 1],
  };
};
