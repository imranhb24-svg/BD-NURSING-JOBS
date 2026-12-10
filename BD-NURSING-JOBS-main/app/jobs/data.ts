export type Job = {
  id: number;
  title: string;
  org: string;
  district: string | null;
  type: string;
  salary: string | null;
  deadline: string | null;
  description: string | null;
  apply_url: string | null;
};
