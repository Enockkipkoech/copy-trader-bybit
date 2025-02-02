export type PolicyType = 'terms' | 'cookie' | 'privacy';

export interface PolicySection {
  title: string;
  content: string;
  subsections?: {
    title: string;
    content: string;
  }[];
}

export interface PolicyContent {
  type: PolicyType;
  title: string;
  lastUpdated: string;
  content: PolicySection[];
}