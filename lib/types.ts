export interface Account {
  id: string;
  name: string;
  domain: string;
  industry: string;
  employee_count: number;
  annual_revenue: string;
  hq_location: string;
  account_stage: string;
  account_owner: string;
  tech_stack: string[];
  recent_news: string;
  icp_fit_score: number;
  created_at: string;
}

export interface Contact {
  id: string;
  account_id: string;
  first_name: string;
  last_name: string;
  email: string;
  title: string;
  role: string;
  seniority: string;
  phone: string;
  linkedin_url: string;
  last_activity_date: string;
  engagement_score: number;
  is_primary: boolean;
}

export interface Opportunity {
  id: string;
  account_id: string;
  name: string;
  stage: string;
  amount: number;
  currency: string;
  close_date: string;
  type: string;
  owner: string;
  products: string[];
  next_step: string;
  created_at: string;
  days_in_stage: number;
  competitors: string[];
}

export type ContentType = "video" | "document" | "case_study" | "one_pager";

export interface ContentItem {
  id: string;
  title: string;
  type: ContentType;
  url: string;
  thumbnail_url: string | null;
  duration_seconds: number | null;
  category: string;
  tags: string[];
  description: string;
}

export interface Enrichment {
  account_id: string;
  technologies: string[];
  compliance_frameworks: string[];
  funding_stage: string;
  hiring_signals: string[];
  web_traffic_trend: string;
  social_presence: { linkedin: number; twitter: number };
}

export interface RoomData {
  accounts: Account[];
  contacts: Contact[];
  opportunities: Opportunity[];
  content: ContentItem[];
  enrichment: Record<string, Enrichment>;
  live: boolean;
}

export type UserRole = "rep" | "buyer";

export interface SessionUser {
  email: string;
  name: string;
  role: UserRole;
  accountId: string | null;
}
