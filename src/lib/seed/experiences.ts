import type { ExperienceType } from "@/lib/types";

export interface ExperienceTypeOption {
  id: ExperienceType;
  label: string;
  icon: string;
  blurb: string;
}

export const EXPERIENCE_TYPES: ExperienceTypeOption[] = [
  {
    id: "food_hospitality",
    label: "Food & hospitality",
    icon: "🍳",
    blurb: "Restaurants, cafés, bars, hotels, catering",
  },
  {
    id: "retail",
    label: "Retail",
    icon: "🛍️",
    blurb: "Stores, floor work, merchandising, stockroom",
  },
  {
    id: "customer_support",
    label: "Customer support",
    icon: "🎧",
    blurb: "Tickets, phones, chat, escalations",
  },
  {
    id: "administration",
    label: "Administration",
    icon: "🗂️",
    blurb: "Scheduling, records, office operations",
  },
  {
    id: "logistics",
    label: "Logistics",
    icon: "📦",
    blurb: "Delivery, warehouse, dispatch, inventory",
  },
  {
    id: "sales",
    label: "Sales",
    icon: "📈",
    blurb: "Outreach, accounts, pipeline, closing",
  },
  {
    id: "creative",
    label: "Creative work",
    icon: "🎨",
    blurb: "Design, writing, content, production",
  },
  {
    id: "technical",
    label: "Technical work",
    icon: "🔧",
    blurb: "Support engineering, QA, data, scripting",
  },
  {
    id: "other",
    label: "Something else",
    icon: "✳️",
    blurb: "Care work, education, trades, gig work",
  },
];

export interface ResponsibilityOption {
  id: string;
  label: string;
  icon: string;
}

/** Shared pool — the same real-world responsibility shows up across sectors. */
export const RESPONSIBILITIES: Record<string, ResponsibilityOption> = {
  schedules: { id: "schedules", label: "Managed schedules", icon: "🗓️" },
  train_employees: {
    id: "train_employees",
    label: "Trained employees",
    icon: "🧑‍🏫",
  },
  resolve_customers: {
    id: "resolve_customers",
    label: "Resolved customer issues",
    icon: "🤝",
  },
  prioritize_rush: {
    id: "prioritize_rush",
    label: "Prioritized work during rushes",
    icon: "⚡",
  },
  inventory: { id: "inventory", label: "Managed inventory", icon: "📋" },
  coordinate_people: {
    id: "coordinate_people",
    label: "Coordinated multiple people",
    icon: "🔀",
  },
  unexpected_problems: {
    id: "unexpected_problems",
    label: "Handled unexpected problems",
    icon: "🧯",
  },
  track_operations: {
    id: "track_operations",
    label: "Tracked daily operations",
    icon: "📊",
  },
  merchandising: {
    id: "merchandising",
    label: "Set up displays & merchandising",
    icon: "🪟",
  },
  cash_reconcile: {
    id: "cash_reconcile",
    label: "Reconciled cash & receipts",
    icon: "🧾",
  },
  upsell: { id: "upsell", label: "Recommended products to customers", icon: "💬" },
  visual_standards: {
    id: "visual_standards",
    label: "Kept things to a standard",
    icon: "📐",
  },
  ticket_triage: {
    id: "ticket_triage",
    label: "Sorted and triaged tickets",
    icon: "🗃️",
  },
  write_macros: {
    id: "write_macros",
    label: "Wrote canned responses",
    icon: "✍️",
  },
  escalations: { id: "escalations", label: "Handled escalations", icon: "🚨" },
  documented_issues: {
    id: "documented_issues",
    label: "Documented recurring issues",
    icon: "🐞",
  },
  quality_review: {
    id: "quality_review",
    label: "Reviewed others' work for quality",
    icon: "🔍",
  },
  chat_multitask: {
    id: "chat_multitask",
    label: "Juggled several conversations at once",
    icon: "🧠",
  },
  product_knowledge: {
    id: "product_knowledge",
    label: "Became the go-to product expert",
    icon: "📚",
  },
  data_entry: { id: "data_entry", label: "Entered & checked data", icon: "⌨️" },
  documents_organize: {
    id: "documents_organize",
    label: "Organized files & records",
    icon: "🗄️",
  },
  vendor_coordination: {
    id: "vendor_coordination",
    label: "Coordinated with vendors",
    icon: "📞",
  },
  expense_tracking: {
    id: "expense_tracking",
    label: "Tracked expenses & budgets",
    icon: "💰",
  },
  meeting_notes: {
    id: "meeting_notes",
    label: "Took notes & summarized meetings",
    icon: "📝",
  },
  process_documentation: {
    id: "process_documentation",
    label: "Wrote down how things get done",
    icon: "📄",
  },
  calendar_triage: {
    id: "calendar_triage",
    label: "Protected someone's calendar",
    icon: "⏳",
  },
  route_planning: {
    id: "route_planning",
    label: "Planned routes or shifts",
    icon: "🗺️",
  },
  track_shipments: {
    id: "track_shipments",
    label: "Tracked shipments & orders",
    icon: "🚚",
  },
  quality_check_loads: {
    id: "quality_check_loads",
    label: "Checked orders for errors",
    icon: "✅",
  },
  lead_research: {
    id: "lead_research",
    label: "Researched leads & accounts",
    icon: "🔎",
  },
  crm_hygiene: {
    id: "crm_hygiene",
    label: "Kept a CRM or tracker clean",
    icon: "🧽",
  },
  outreach_writing: {
    id: "outreach_writing",
    label: "Wrote outreach messages",
    icon: "📨",
  },
  objection_handling: {
    id: "objection_handling",
    label: "Handled objections",
    icon: "🛡️",
  },
  pipeline_tracking: {
    id: "pipeline_tracking",
    label: "Tracked a pipeline",
    icon: "📶",
  },
  demo_delivery: {
    id: "demo_delivery",
    label: "Walked people through a product",
    icon: "🖥️",
  },
  competitor_awareness: {
    id: "competitor_awareness",
    label: "Kept tabs on competitors",
    icon: "👀",
  },
  content_production: {
    id: "content_production",
    label: "Produced content on a deadline",
    icon: "🎬",
  },
  brand_consistency: {
    id: "brand_consistency",
    label: "Kept work on-brand",
    icon: "🎯",
  },
  client_feedback: {
    id: "client_feedback",
    label: "Worked through client feedback",
    icon: "💌",
  },
  project_deadlines: {
    id: "project_deadlines",
    label: "Owned deadlines end to end",
    icon: "🏁",
  },
  asset_organization: {
    id: "asset_organization",
    label: "Organized assets & versions",
    icon: "🧩",
  },
  copy_variants: {
    id: "copy_variants",
    label: "Wrote several versions of the same thing",
    icon: "🔁",
  },
  research_references: {
    id: "research_references",
    label: "Gathered references & research",
    icon: "🗞️",
  },
  feedback_synthesis: {
    id: "feedback_synthesis",
    label: "Turned messy feedback into themes",
    icon: "🧵",
  },
  debugging: { id: "debugging", label: "Debugged things that broke", icon: "🪛" },
  testing_manual: {
    id: "testing_manual",
    label: "Tested software by hand",
    icon: "🧪",
  },
  documentation: {
    id: "documentation",
    label: "Wrote documentation",
    icon: "📘",
  },
  data_cleanup: {
    id: "data_cleanup",
    label: "Cleaned up messy data",
    icon: "🧹",
  },
  automation_scripts: {
    id: "automation_scripts",
    label: "Automated a repetitive task",
    icon: "⚙️",
  },
  requirements_gathering: {
    id: "requirements_gathering",
    label: "Figured out what people actually needed",
    icon: "🧭",
  },
  code_review: { id: "code_review", label: "Reviewed others' code", icon: "🔬" },
  monitoring: {
    id: "monitoring",
    label: "Watched dashboards & alerts",
    icon: "📡",
  },
};

export const RESPONSIBILITIES_BY_TYPE: Record<ExperienceType, string[]> = {
  food_hospitality: [
    "schedules",
    "train_employees",
    "resolve_customers",
    "prioritize_rush",
    "inventory",
    "coordinate_people",
    "unexpected_problems",
    "track_operations",
  ],
  retail: [
    "resolve_customers",
    "inventory",
    "merchandising",
    "cash_reconcile",
    "train_employees",
    "upsell",
    "visual_standards",
    "track_operations",
  ],
  customer_support: [
    "resolve_customers",
    "ticket_triage",
    "write_macros",
    "escalations",
    "documented_issues",
    "quality_review",
    "chat_multitask",
    "product_knowledge",
  ],
  administration: [
    "schedules",
    "data_entry",
    "documents_organize",
    "vendor_coordination",
    "expense_tracking",
    "meeting_notes",
    "process_documentation",
    "calendar_triage",
  ],
  logistics: [
    "route_planning",
    "inventory",
    "track_shipments",
    "quality_check_loads",
    "unexpected_problems",
    "coordinate_people",
    "data_entry",
    "vendor_coordination",
  ],
  sales: [
    "lead_research",
    "crm_hygiene",
    "outreach_writing",
    "objection_handling",
    "pipeline_tracking",
    "demo_delivery",
    "competitor_awareness",
    "resolve_customers",
  ],
  creative: [
    "content_production",
    "brand_consistency",
    "client_feedback",
    "project_deadlines",
    "asset_organization",
    "copy_variants",
    "research_references",
    "feedback_synthesis",
  ],
  technical: [
    "debugging",
    "testing_manual",
    "documentation",
    "data_cleanup",
    "automation_scripts",
    "requirements_gathering",
    "code_review",
    "monitoring",
  ],
  other: [
    "coordinate_people",
    "unexpected_problems",
    "train_employees",
    "track_operations",
    "resolve_customers",
    "data_entry",
    "documents_organize",
    "project_deadlines",
  ],
};

/** Plain-language role label shown in the "You said" step. */
export function inferRoleLabel(
  type: ExperienceType,
  responsibilities: string[],
): string {
  const leads =
    responsibilities.includes("train_employees") ||
    responsibilities.includes("coordinate_people") ||
    responsibilities.includes("schedules");

  const labels: Record<ExperienceType, [string, string]> = {
    food_hospitality: ["Restaurant floor manager", "Restaurant & café worker"],
    retail: ["Retail shift lead", "Retail associate"],
    customer_support: ["Support team lead", "Customer support rep"],
    administration: ["Operations administrator", "Administrative assistant"],
    logistics: ["Logistics coordinator", "Logistics & warehouse worker"],
    sales: ["Sales team lead", "Sales representative"],
    creative: ["Creative producer", "Creative freelancer"],
    technical: ["Technical operations lead", "Technical support specialist"],
    other: ["Team coordinator", "Frontline worker"],
  };

  return labels[type][leads ? 0 : 1];
}
