export interface ICredits {
  id: number;
  slug: string;
  title: string;
  text: string;
  type: 'individual' | 'legal';
}
export interface ICreditsStep {
  id: number;
  title: string;
  text: string;
}
