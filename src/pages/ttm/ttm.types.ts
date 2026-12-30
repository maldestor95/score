export type questionT = {
  Q: string;
  R: string;
  source: string;
  position: number;
  defi: boolean;
};
export type questionsT = {
  theme: string;
  questions: questionT[];
  defis?: questionT[];
  categorie: string
}[] ;