// Seed data copied verbatim from the Secureframe CRM API server
// (https://github.com/secureframe/salesroom-crm-servers), fetched live
// Dec 22, 2026. Used as the offline fallback when the local CRM
// binary is not running on http://localhost:8080.
import type { Account, Contact, Opportunity, ContentItem, Enrichment } from './types';

export const SEED_ACCOUNTS: Account[] = [
  {
    "id": "acc_001",
    "name": "Meridian Robotics",
    "domain": "meridianrobotics.com",
    "industry": "Manufacturing",
    "employee_count": 1500,
    "annual_revenue": "$450M",
    "hq_location": "Detroit, MI",
    "account_stage": "Active Opportunity",
    "account_owner": "Sarah Chen",
    "tech_stack": [
      "AWS",
      "Snowflake",
      "Kubernetes",
      "Terraform",
      "Jira"
    ],
    "recent_news": "Opened new autonomous assembly facility in Austin, TX in Q1 2026",
    "icp_fit_score": 84,
    "created_at": "2026-07-24T09:00:00Z"
  },
  {
    "id": "acc_002",
    "name": "Velora Health",
    "domain": "velorahealth.com",
    "industry": "Healthcare",
    "employee_count": 4200,
    "annual_revenue": "$2.1B",
    "hq_location": "Boston, MA",
    "account_stage": "Active Opportunity",
    "account_owner": "Marcus Thompson",
    "tech_stack": [
      "Azure",
      "Databricks",
      "Okta",
      "ServiceNow",
      "Splunk"
    ],
    "recent_news": "Acquired HealthSync Analytics for $340M, expanding AI diagnostics portfolio",
    "icp_fit_score": 91,
    "created_at": "2026-08-08T14:30:00Z"
  },
  {
    "id": "acc_003",
    "name": "Stratos Cloud Systems",
    "domain": "stratoscloud.io",
    "industry": "Technology",
    "employee_count": 620,
    "annual_revenue": "$95M",
    "hq_location": "Austin, TX",
    "account_stage": "Active Opportunity",
    "account_owner": "Sarah Chen",
    "tech_stack": [
      "GCP",
      "Kafka",
      "Redis",
      "ArgoCD",
      "Datadog"
    ],
    "recent_news": "Launched multi-region edge computing platform at CloudExpo 2026",
    "icp_fit_score": 78,
    "created_at": "2026-09-15T11:15:00Z"
  }
];

export const SEED_CONTACTS: Contact[] = [
  {
    "id": "con_001",
    "account_id": "acc_001",
    "first_name": "David",
    "last_name": "Park",
    "email": "d.park@meridianrobotics.com",
    "title": "VP of Engineering",
    "role": "Champion",
    "seniority": "VP",
    "phone": "+1-313-555-0142",
    "linkedin_url": "https://linkedin.com/in/davidpark",
    "last_activity_date": "2026-11-29T16:45:00Z",
    "engagement_score": 85,
    "is_primary": true
  },
  {
    "id": "con_002",
    "account_id": "acc_001",
    "first_name": "Lisa",
    "last_name": "Nakamura",
    "email": "l.nakamura@meridianrobotics.com",
    "title": "Chief Financial Officer",
    "role": "Economic Buyer",
    "seniority": "C-Suite",
    "phone": "+1-313-555-0198",
    "linkedin_url": "https://linkedin.com/in/lisanakamura",
    "last_activity_date": "2026-11-23T10:30:00Z",
    "engagement_score": 62,
    "is_primary": false
  },
  {
    "id": "con_003",
    "account_id": "acc_001",
    "first_name": "Tom",
    "last_name": "Brennan",
    "email": "t.brennan@meridianrobotics.com",
    "title": "Director of IT Infrastructure",
    "role": "Technical Evaluator",
    "seniority": "Director",
    "phone": "+1-313-555-0167",
    "linkedin_url": "https://linkedin.com/in/tombrennan",
    "last_activity_date": "2026-11-28T14:20:00Z",
    "engagement_score": 78,
    "is_primary": false
  },
  {
    "id": "con_004",
    "account_id": "acc_001",
    "first_name": "Aisha",
    "last_name": "Williams",
    "email": "a.williams@meridianrobotics.com",
    "title": "Engineering Manager",
    "role": "End User",
    "seniority": "Manager",
    "phone": "+1-313-555-0213",
    "linkedin_url": "https://linkedin.com/in/aishawilliams",
    "last_activity_date": "2026-11-19T09:10:00Z",
    "engagement_score": 45,
    "is_primary": false
  },
  {
    "id": "con_005",
    "account_id": "acc_001",
    "first_name": "Robert",
    "last_name": "Kim",
    "email": "r.kim@meridianrobotics.com",
    "title": "Chief Executive Officer",
    "role": "Executive Sponsor",
    "seniority": "C-Suite",
    "phone": "+1-313-555-0101",
    "linkedin_url": "https://linkedin.com/in/robertkim",
    "last_activity_date": "2026-11-11T11:00:00Z",
    "engagement_score": 30,
    "is_primary": false
  },
  {
    "id": "con_006",
    "account_id": "acc_002",
    "first_name": "Priya",
    "last_name": "Sharma",
    "email": "p.sharma@velorahealth.com",
    "title": "VP of Operations",
    "role": "Champion",
    "seniority": "VP",
    "phone": "+1-617-555-0334",
    "linkedin_url": "https://linkedin.com/in/priyasharma",
    "last_activity_date": "2026-12-01T09:15:00Z",
    "engagement_score": 91,
    "is_primary": true
  },
  {
    "id": "con_007",
    "account_id": "acc_002",
    "first_name": "James",
    "last_name": "Mitchell",
    "email": "j.mitchell@velorahealth.com",
    "title": "Chief Financial Officer",
    "role": "Economic Buyer",
    "seniority": "C-Suite",
    "phone": "+1-617-555-0278",
    "linkedin_url": "https://linkedin.com/in/jamesmitchell",
    "last_activity_date": "2026-11-21T15:30:00Z",
    "engagement_score": 55,
    "is_primary": false
  },
  {
    "id": "con_008",
    "account_id": "acc_002",
    "first_name": "Elena",
    "last_name": "Rodriguez",
    "email": "e.rodriguez@velorahealth.com",
    "title": "Director of Engineering",
    "role": "Technical Evaluator",
    "seniority": "Director",
    "phone": "+1-617-555-0412",
    "linkedin_url": "https://linkedin.com/in/elenarodriguez",
    "last_activity_date": "2026-11-30T11:45:00Z",
    "engagement_score": 82,
    "is_primary": false
  },
  {
    "id": "con_009",
    "account_id": "acc_002",
    "first_name": "Kevin",
    "last_name": "O'Brien",
    "email": "k.obrien@velorahealth.com",
    "title": "IT Systems Manager",
    "role": "End User",
    "seniority": "Manager",
    "phone": "+1-617-555-0156",
    "linkedin_url": "https://linkedin.com/in/kevinobrien",
    "last_activity_date": "2026-11-26T13:20:00Z",
    "engagement_score": 68,
    "is_primary": false
  },
  {
    "id": "con_010",
    "account_id": "acc_002",
    "first_name": "Sarah",
    "last_name": "Foster",
    "email": "s.foster@velorahealth.com",
    "title": "Chief Technology Officer",
    "role": "Executive Sponsor",
    "seniority": "C-Suite",
    "phone": "+1-617-555-0389",
    "linkedin_url": "https://linkedin.com/in/sarahfoster",
    "last_activity_date": "2026-11-16T10:00:00Z",
    "engagement_score": 40,
    "is_primary": false
  },
  {
    "id": "con_011",
    "account_id": "acc_002",
    "first_name": "Michael",
    "last_name": "Chang",
    "email": "m.chang@velorahealth.com",
    "title": "Senior Security Analyst",
    "role": "Technical Evaluator",
    "seniority": "IC",
    "phone": "+1-617-555-0445",
    "linkedin_url": "https://linkedin.com/in/michaelchang",
    "last_activity_date": "2026-11-27T16:30:00Z",
    "engagement_score": 73,
    "is_primary": false
  },
  {
    "id": "con_012",
    "account_id": "acc_003",
    "first_name": "Alex",
    "last_name": "Rivera",
    "email": "a.rivera@stratoscloud.io",
    "title": "Head of Platform Engineering",
    "role": "Champion",
    "seniority": "Director",
    "phone": "+1-512-555-0187",
    "linkedin_url": "https://linkedin.com/in/alexrivera",
    "last_activity_date": "2026-11-30T17:00:00Z",
    "engagement_score": 88,
    "is_primary": true
  },
  {
    "id": "con_013",
    "account_id": "acc_003",
    "first_name": "Natalie",
    "last_name": "Dunn",
    "email": "n.dunn@stratoscloud.io",
    "title": "VP of Finance",
    "role": "Economic Buyer",
    "seniority": "VP",
    "phone": "+1-512-555-0234",
    "linkedin_url": "https://linkedin.com/in/nataliedunn",
    "last_activity_date": "2026-11-22T14:00:00Z",
    "engagement_score": 50,
    "is_primary": false
  },
  {
    "id": "con_014",
    "account_id": "acc_003",
    "first_name": "Chris",
    "last_name": "Tanaka",
    "email": "c.tanaka@stratoscloud.io",
    "title": "Staff Software Engineer",
    "role": "Technical Evaluator",
    "seniority": "IC",
    "phone": "+1-512-555-0312",
    "linkedin_url": "https://linkedin.com/in/christanaka",
    "last_activity_date": "2026-11-29T10:30:00Z",
    "engagement_score": 76,
    "is_primary": false
  },
  {
    "id": "con_015",
    "account_id": "acc_003",
    "first_name": "Jordan",
    "last_name": "Hayes",
    "email": "j.hayes@stratoscloud.io",
    "title": "Senior Product Manager",
    "role": "End User",
    "seniority": "Manager",
    "phone": "+1-512-555-0278",
    "linkedin_url": "https://linkedin.com/in/jordanhayes",
    "last_activity_date": "2026-11-25T09:45:00Z",
    "engagement_score": 60,
    "is_primary": false
  },
  {
    "id": "con_016",
    "account_id": "acc_003",
    "first_name": "Maya",
    "last_name": "Patel",
    "email": "m.patel@stratoscloud.io",
    "title": "Chief Technology Officer",
    "role": "Executive Sponsor",
    "seniority": "C-Suite",
    "phone": "+1-512-555-0145",
    "linkedin_url": "https://linkedin.com/in/mayapatel",
    "last_activity_date": "2026-11-13T16:00:00Z",
    "engagement_score": 35,
    "is_primary": false
  }
];

export const SEED_OPPORTUNITIES: Opportunity[] = [
  {
    "id": "opp_001",
    "account_id": "acc_001",
    "name": "Meridian Robotics - Platform License",
    "stage": "Proposal",
    "amount": 380000,
    "currency": "USD",
    "close_date": "2027-01-16",
    "type": "New Business",
    "owner": "Sarah Chen",
    "products": [
      "Platform Core",
      "Analytics Module",
      "API Access"
    ],
    "next_step": "Send revised pricing proposal by Dec 6th",
    "created_at": "2026-08-13T08:00:00Z",
    "days_in_stage": 45,
    "competitors": [
      "Dataloop",
      "Acme Platform"
    ]
  },
  {
    "id": "opp_005",
    "account_id": "acc_001",
    "name": "Meridian Robotics - Analytics Expansion",
    "stage": "Discovery",
    "amount": 120000,
    "currency": "USD",
    "close_date": "2027-04-03",
    "type": "Expansion",
    "owner": "Sarah Chen",
    "products": [
      "Advanced Analytics",
      "Custom Dashboards"
    ],
    "next_step": "Schedule analytics workshop with Aisha's engineering team",
    "created_at": "2026-11-16T09:00:00Z",
    "days_in_stage": 16,
    "competitors": []
  },
  {
    "id": "opp_002",
    "account_id": "acc_002",
    "name": "Velora Health - Enterprise Suite",
    "stage": "Technical Evaluation",
    "amount": 1200000,
    "currency": "USD",
    "close_date": "2027-03-03",
    "type": "New Business",
    "owner": "Marcus Thompson",
    "products": [
      "Enterprise Platform",
      "HIPAA Module",
      "Advanced Analytics",
      "SSO Integration"
    ],
    "next_step": "Schedule technical deep-dive with Elena's engineering team",
    "created_at": "2026-09-11T10:30:00Z",
    "days_in_stage": 22,
    "competitors": [
      "Innovaccer",
      "Health Catalyst"
    ]
  },
  {
    "id": "opp_003",
    "account_id": "acc_002",
    "name": "Velora Health - Security Add-on",
    "stage": "Discovery",
    "amount": 180000,
    "currency": "USD",
    "close_date": "2027-04-18",
    "type": "Expansion",
    "owner": "Marcus Thompson",
    "products": [
      "Security Suite",
      "Compliance Dashboard"
    ],
    "next_step": "Gather security requirements from Michael Chang",
    "created_at": "2026-11-21T09:00:00Z",
    "days_in_stage": 8,
    "competitors": []
  },
  {
    "id": "opp_004",
    "account_id": "acc_003",
    "name": "Stratos Cloud - Growth Plan",
    "stage": "Negotiation",
    "amount": 95000,
    "currency": "USD",
    "close_date": "2027-01-01",
    "type": "Expansion",
    "owner": "Sarah Chen",
    "products": [
      "Growth Tier",
      "Premium Support"
    ],
    "next_step": "Finalize contract terms with Natalie by Dec 9th",
    "created_at": "2026-10-05T13:00:00Z",
    "days_in_stage": 15,
    "competitors": [
      "LaunchDarkly"
    ]
  }
];

export const SEED_CONTENT: ContentItem[] = [
  {
    "id": "cnt_001",
    "title": "Platform Overview Demo",
    "type": "video",
    "url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    "thumbnail_url": "https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg",
    "duration_seconds": 340,
    "category": "Product Demo",
    "tags": [
      "platform",
      "overview",
      "demo"
    ],
    "description": "End-to-end walkthrough of the core platform capabilities, integrations, and admin experience."
  },
  {
    "id": "cnt_005",
    "title": "Customer Success: CarePoint Health",
    "type": "video",
    "url": "https://www.youtube.com/watch?v=9bZkp7q19f0",
    "thumbnail_url": "https://img.youtube.com/vi/9bZkp7q19f0/hqdefault.jpg",
    "duration_seconds": 480,
    "category": "Customer Story",
    "tags": [
      "healthcare",
      "customer story",
      "integration"
    ],
    "description": "CarePoint Health shares how they unified 12 data sources and improved clinician workflows with our platform."
  },
  {
    "id": "cnt_008",
    "title": "Product Roadmap 2026",
    "type": "video",
    "url": "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    "thumbnail_url": "https://img.youtube.com/vi/jNQXAC9IVRw/hqdefault.jpg",
    "duration_seconds": 720,
    "category": "Product Demo",
    "tags": [
      "roadmap",
      "product",
      "2026",
      "features"
    ],
    "description": "Upcoming platform features including AI-powered insights, advanced workflow automation, and enhanced API capabilities."
  },
  {
    "id": "cnt_011",
    "title": "Analytics Dashboard Walkthrough",
    "type": "video",
    "url": "https://www.youtube.com/watch?v=M7lc1UVf-VE",
    "thumbnail_url": "https://img.youtube.com/vi/M7lc1UVf-VE/hqdefault.jpg",
    "duration_seconds": 560,
    "category": "Product Demo",
    "tags": [
      "analytics",
      "dashboard",
      "reporting",
      "demo"
    ],
    "description": "Deep dive into real-time analytics dashboards, custom report builder, and executive summary views."
  },
  {
    "id": "cnt_012",
    "title": "HIPAA Compliance and Data Security Demo",
    "type": "video",
    "url": "https://www.youtube.com/watch?v=ZZ5LpwO-An4",
    "thumbnail_url": "https://img.youtube.com/vi/ZZ5LpwO-An4/hqdefault.jpg",
    "duration_seconds": 410,
    "category": "Security",
    "tags": [
      "HIPAA",
      "security",
      "compliance",
      "healthcare",
      "demo"
    ],
    "description": "Walkthrough of HIPAA-compliant data handling, audit logging, encryption at rest and in transit, and BAA process."
  },
  {
    "id": "cnt_002",
    "title": "Case Study: Apex Manufacturing",
    "type": "case_study",
    "url": "http://localhost:8080/static/docs/case-study-apex-manufacturing.pdf",
    "thumbnail_url": "http://localhost:8080/static/thumbnails/case-study-apex-manufacturing.svg",
    "duration_seconds": null,
    "category": "Customer Story",
    "tags": [
      "manufacturing",
      "enterprise",
      "case study",
      "ROI"
    ],
    "description": "How Apex Manufacturing reduced operational costs by 32% and accelerated production timelines using our platform."
  },
  {
    "id": "cnt_013",
    "title": "Case Study: Lumen Healthcare Network",
    "type": "case_study",
    "url": "http://localhost:8080/static/docs/case-study-lumen-healthcare.pdf",
    "thumbnail_url": "http://localhost:8080/static/thumbnails/case-study-lumen-healthcare.svg",
    "duration_seconds": null,
    "category": "Customer Story",
    "tags": [
      "healthcare",
      "case study",
      "HIPAA",
      "integration",
      "data pipeline"
    ],
    "description": "How Lumen Healthcare Network consolidated 8 legacy systems into a single platform while maintaining HIPAA compliance across 14 facilities."
  },
  {
    "id": "cnt_014",
    "title": "Case Study: Nimbus SaaS",
    "type": "case_study",
    "url": "http://localhost:8080/static/docs/case-study-nimbus-saas.pdf",
    "thumbnail_url": "http://localhost:8080/static/thumbnails/case-study-nimbus-saas.svg",
    "duration_seconds": null,
    "category": "Customer Story",
    "tags": [
      "SaaS",
      "technology",
      "case study",
      "scalability",
      "growth"
    ],
    "description": "How Nimbus SaaS scaled from 50 to 500 engineers and reduced deployment time by 74% after adopting our platform."
  },
  {
    "id": "cnt_003",
    "title": "ROI Analysis Template",
    "type": "document",
    "url": "http://localhost:8080/static/docs/roi-analysis-template.pdf",
    "thumbnail_url": "http://localhost:8080/static/thumbnails/roi-analysis-template.svg",
    "duration_seconds": null,
    "category": "Pricing",
    "tags": [
      "ROI",
      "pricing",
      "financial analysis"
    ],
    "description": "Customizable ROI calculator showing projected cost savings and efficiency gains over 3 years."
  },
  {
    "id": "cnt_006",
    "title": "Technical Architecture Deep Dive",
    "type": "document",
    "url": "http://localhost:8080/static/docs/technical-architecture.pdf",
    "thumbnail_url": "http://localhost:8080/static/thumbnails/technical-architecture.svg",
    "duration_seconds": null,
    "category": "Technical Overview",
    "tags": [
      "architecture",
      "infrastructure",
      "scalability",
      "API"
    ],
    "description": "Detailed technical overview of platform architecture, data flow, API design, and scalability guarantees."
  },
  {
    "id": "cnt_007",
    "title": "Implementation Playbook",
    "type": "document",
    "url": "http://localhost:8080/static/docs/implementation-playbook.pdf",
    "thumbnail_url": "http://localhost:8080/static/thumbnails/implementation-playbook.svg",
    "duration_seconds": null,
    "category": "Technical Overview",
    "tags": [
      "implementation",
      "onboarding",
      "timeline",
      "best practices"
    ],
    "description": "Step-by-step implementation guide covering onboarding, data migration, integration, and go-live checklist."
  },
  {
    "id": "cnt_009",
    "title": "Data Migration Guide",
    "type": "document",
    "url": "http://localhost:8080/static/docs/data-migration-guide.pdf",
    "thumbnail_url": "http://localhost:8080/static/thumbnails/data-migration-guide.svg",
    "duration_seconds": null,
    "category": "Technical Overview",
    "tags": [
      "migration",
      "data",
      "ETL",
      "onboarding"
    ],
    "description": "Comprehensive guide for migrating existing data into the platform with zero downtime strategies."
  },
  {
    "id": "cnt_015",
    "title": "Enterprise Pricing Guide",
    "type": "document",
    "url": "http://localhost:8080/static/docs/enterprise-pricing-guide.pdf",
    "thumbnail_url": "http://localhost:8080/static/thumbnails/enterprise-pricing-guide.svg",
    "duration_seconds": null,
    "category": "Pricing",
    "tags": [
      "pricing",
      "enterprise",
      "tiers",
      "packaging"
    ],
    "description": "Detailed breakdown of platform tiers, per-seat pricing, volume discounts, and add-on module costs."
  },
  {
    "id": "cnt_004",
    "title": "Security & Compliance Overview",
    "type": "one_pager",
    "url": "http://localhost:8080/static/docs/security-compliance-overview.pdf",
    "thumbnail_url": "http://localhost:8080/static/thumbnails/security-compliance-overview.svg",
    "duration_seconds": null,
    "category": "Security",
    "tags": [
      "security",
      "compliance",
      "SOC 2",
      "HIPAA",
      "encryption"
    ],
    "description": "One-page summary of our security posture, compliance certifications, and data handling practices."
  },
  {
    "id": "cnt_010",
    "title": "Competitive Comparison Brief",
    "type": "one_pager",
    "url": "http://localhost:8080/static/docs/competitive-comparison.pdf",
    "thumbnail_url": "http://localhost:8080/static/thumbnails/competitive-comparison.svg",
    "duration_seconds": null,
    "category": "Product Demo",
    "tags": [
      "competitive",
      "comparison",
      "differentiators"
    ],
    "description": "Side-by-side comparison highlighting key platform differentiators against top competitors."
  },
  {
    "id": "cnt_016",
    "title": "Platform at a Glance",
    "type": "one_pager",
    "url": "http://localhost:8080/static/docs/platform-at-a-glance.pdf",
    "thumbnail_url": "http://localhost:8080/static/thumbnails/platform-at-a-glance.svg",
    "duration_seconds": null,
    "category": "Product Demo",
    "tags": [
      "overview",
      "platform",
      "summary",
      "executive"
    ],
    "description": "Executive-friendly one-pager covering platform capabilities, key integrations, deployment options, and support tiers."
  }
];

export const SEED_ENRICHMENT: Record<string, Enrichment> = {
  "acc_001": {
    "account_id": "acc_001",
    "technologies": [
      "AWS",
      "Snowflake",
      "Kubernetes",
      "Terraform",
      "Jenkins",
      "PostgreSQL",
      "Grafana"
    ],
    "compliance_frameworks": [
      "ISO 27001",
      "SOC 2 Type II"
    ],
    "funding_stage": "Series C",
    "hiring_signals": [
      "Senior Robotics Engineer (3 openings)",
      "DevOps Lead",
      "Data Platform Architect"
    ],
    "web_traffic_trend": "Growing",
    "social_presence": {
      "linkedin": 12400,
      "twitter": 5800
    }
  },
  "acc_002": {
    "account_id": "acc_002",
    "technologies": [
      "Azure",
      "Databricks",
      "Okta",
      "ServiceNow",
      "Splunk",
      "Terraform",
      "MongoDB"
    ],
    "compliance_frameworks": [
      "HIPAA",
      "HITRUST CSF",
      "SOC 2 Type II",
      "ISO 27001"
    ],
    "funding_stage": "Series D",
    "hiring_signals": [
      "VP of Information Security",
      "Cloud Security Engineer (2 openings)",
      "Senior DevOps Engineer",
      "HIPAA Compliance Manager"
    ],
    "web_traffic_trend": "Growing",
    "social_presence": {
      "linkedin": 28500,
      "twitter": 11200
    }
  },
  "acc_003": {
    "account_id": "acc_003",
    "technologies": [
      "GCP",
      "Kafka",
      "Redis",
      "ArgoCD",
      "Datadog",
      "Go",
      "React"
    ],
    "compliance_frameworks": [
      "SOC 2 Type II",
      "ISO 27001"
    ],
    "funding_stage": "Series B",
    "hiring_signals": [
      "Staff Platform Engineer",
      "Site Reliability Engineer",
      "Engineering Manager - Edge Computing"
    ],
    "web_traffic_trend": "Stable",
    "social_presence": {
      "linkedin": 4200,
      "twitter": 2100
    }
  }
};

export const DEMO_USERS = [
  { email: 'sarah.chen@salesroom.io', name: 'Sarah Chen', role: 'rep' as const, accountId: null },
  { email: 'marcus.thompson@salesroom.io', name: 'Marcus Thompson', role: 'rep' as const, accountId: null },
  { email: 'd.park@meridianrobotics.com', name: 'David Park', role: 'buyer' as const, accountId: 'acc_001' },
  { email: 'p.sharma@velorahealth.com', name: 'Priya Sharma', role: 'buyer' as const, accountId: 'acc_002' },
  { email: 'e.rodriguez@velorahealth.com', name: 'Elena Rodriguez', role: 'buyer' as const, accountId: 'acc_002' },
];

export const DEMO_PASSWORD = 'demo1234';
export const DEFAULT_ACCOUNT_ID = 'acc_001';
