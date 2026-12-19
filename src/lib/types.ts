export type Author = {
  name: string;
  slug: string;
  avatar: string;
  portfolioAvatar?: string;
  role: string;
  profession: string;
  education: string[];
  languages?: string[];
  country?: string;
  linkedIn?: string;
  bio: string;
  expertise: string[];
};

export type ArticleAuthor = {
  name: string;
  slug?: string;
  avatar?: string;
};

export type Article = {
  slug: string;
  title: string;
  deck: string;
  date: string;
  readTime: number;
  tags: string[];
  image: string;
  authors: ArticleAuthor[];
  bodyHtml?: string;
};
