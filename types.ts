
export enum Channel {
  SEO = 'SEO',
  PaidAds = 'Paid Ads',
  ContentMarketing = 'Content Marketing',
  Referrals = 'Referrals',
  Partnerships = 'Partnerships'
}

export interface Question {
  id: string;
  text: string;
  channels: Channel[];
}

export interface Section {
  id: number;
  title: string;
  questions: Question[];
}

export interface ResultContent {
  identity: string;
  headline: string;
  insight: string;
  hiddenProblem: string;
  quickWin: string;
  aiAngle: string;
}

export enum ScoreStatus {
  HIGH = 'High',
  MEDIUM = 'Medium',
  LOW = 'Low'
}
