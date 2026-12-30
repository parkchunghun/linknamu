// 프로필과 링크는 이 파일에서 수정합니다.

export type LinkItem = {
  /** 클릭 수 저장에 쓰는 고유 키. 바꾸면 집계가 새로 시작됩니다. */
  id: string;
  title: string;
  description?: string;
  url: string;
};

export const profile = {
  name: "박중훈",
  bio: "임상병리사 | AI 공부중",
  image: "/profile.svg",
};

// TODO: 아래 링크는 모두 더미값입니다. 실제 주소와 설명으로 바꾸세요.
export const links: LinkItem[] = [
  { id: "github", title: "GitHub", description: "만들고 있는 프로젝트", url: "https://github.com" },
  { id: "linkedin", title: "LinkedIn", description: "경력과 이력", url: "https://www.linkedin.com" },
  { id: "blog", title: "Blog", description: "개발 이야기와 일상 기록", url: "https://example.com" },
];
