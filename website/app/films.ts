/* 本站两部片子的唯一映射：地址、封面、画幅、文字摘要与出口。
   封面随站点在 public/media/films/；视频放 website/media-src/films/（不进版本库），
   部署时复制到站点根 media/films/。 */

export type SiteFilmId = "career" | "family";

export type SiteFilm = {
  id: SiteFilmId;
  title: string;
  src: string;
  poster: string;
  width: number;
  height: number;
  summary: string;
  fallbackHref: string;
  productHref: string;
  productLabel: string;
};

export const SITE_FILMS: Record<SiteFilmId, SiteFilm> = {
  career: {
    id: "career",
    title: "从真实家庭出发",
    src: "/media/films/career-film.mp4",
    poster: "/media/films/career-poster.jpg",
    width: 1920,
    height: 1080,
    summary:
      "片子从一家人围坐的真实场景开始，依次谈月明长期的家庭教育一线积累、知识整理、智能连接和真实应用。",
    fallbackHref: "#film-career-fallback",
    productHref: "https://ymai.me/",
    productLabel: "认识月明",
  },
  family: {
    id: "family",
    title: "Family Space 产品片",
    src: "/media/films/family-film.mp4",
    poster: "/media/films/family-poster.jpg",
    width: 1080,
    height: 1920,
    summary:
      "片子从一位父亲陪女儿画画的日常开始，随后用 Family Space「今天」里的真实对话记录，展示一家人怎样把发生过的对话留下来、再回来接着聊。",
    fallbackHref: "#film-family-fallback",
    productHref: "https://ymai.love/",
    productLabel: "进入家庭空间",
  },
};
