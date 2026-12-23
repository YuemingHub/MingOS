/* 本站两部片子的唯一映射：地址、封面、画幅、时长、字幕状态与文字摘要。
   本地候选期视频与封面放在 public/media-local/，不进版本库、不推远端。 */

export type SiteFilmId = "career" | "family";

export type SiteFilm = {
  id: SiteFilmId;
  title: string;
  shortTitle: string;
  label: string;
  src: string;
  poster: string;
  width: number;
  height: number;
  durationLabel: string;
  captions: string;
  summary: string;
  fallbackHref: string;
  productHref: string;
  productLabel: string;
};

export const SITE_FILMS: Record<SiteFilmId, SiteFilm> = {
  career: {
    id: "career",
    title: "从真实家庭出发",
    shortTitle: "事业短片 · 从真实家庭出发",
    label: "事业片 · 横屏",
    src: "/media-local/career-film.mp4",
    poster: "/media-local/career-poster.jpg",
    width: 1920,
    height: 1080,
    durationLabel: "1 分 34 秒",
    captions: "无独立字幕轨；关键句以画面内嵌字幕呈现（抽帧可见）。",
    summary:
      "片子从一家人围坐的真实场景开始，依次谈月明长期的家庭教育一线积累、知识整理、智能连接和真实应用。",
    fallbackHref: "#film-career-fallback",
    productHref: "https://ymai.me/",
    productLabel: "认识月明",
  },
  family: {
    id: "family",
    title: "Family Space 产品片",
    shortTitle: "家明短片 · 在一个家里，这意味着什么",
    label: "竖屏 · 家明",
    src: "/media-local/family-film.mp4",
    poster: "/media-local/family-poster.jpg",
    width: 1080,
    height: 1920,
    durationLabel: "3 分 36 秒",
    captions: "没有独立字幕轨；抽检画面未见内嵌字幕，信息在应用界面和片头文案里。",
    summary:
      "片子从一位父亲陪女儿画画的日常开始，随后用 Family Space「今天」里的真实对话记录，展示一家人怎样把发生过的对话留下来、再回来接着聊。",
    fallbackHref: "#film-family-fallback",
    productHref: "https://ymai.love/",
    productLabel: "进入家庭空间",
  },
};
