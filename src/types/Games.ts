export type Game = {
  id: string;
  name: string;
  description: string;
  icon: string;
  src: string; // iframe launch url
  categoryIds: number[];
};

export type Category = {
  id: number;
  name: string;
};
