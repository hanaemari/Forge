import type { SkillCategory } from "@/lib/types";

export interface MappedSkill {
  name: string;
  category: SkillCategory;
}

/**
 * Deterministic responsibility -> project-ready skill mapping.
 *
 * This is the default translation path, not a degraded one: the demo must work
 * with no API key, no network, and identical output every run. The LLM path in
 * `provider.ts` can enrich the summary, but never replaces this vocabulary —
 * matching in `lib/matching.ts` depends on these exact skill names.
 */
export const SKILL_MAP: Record<string, MappedSkill[]> = {
  schedules: [
    { name: "Resource allocation", category: "Project Coordination" },
    { name: "Workflow prioritization", category: "Project Coordination" },
  ],
  train_employees: [
    { name: "Team coordination", category: "Project Coordination" },
    { name: "Process documentation", category: "AI Operations" },
  ],
  resolve_customers: [
    { name: "Conflict de-escalation", category: "Customer Operations" },
    { name: "Customer judgment", category: "Customer Operations" },
  ],
  prioritize_rush: [
    { name: "Operations under pressure", category: "AI Operations" },
    { name: "Workflow prioritization", category: "Project Coordination" },
  ],
  inventory: [
    { name: "Detail verification", category: "Data Operations" },
    { name: "Operational tracking", category: "Data Operations" },
  ],
  coordinate_people: [
    { name: "Team coordination", category: "Project Coordination" },
    { name: "Stakeholder communication", category: "Project Coordination" },
  ],
  unexpected_problems: [
    { name: "Ambiguity handling", category: "AI Operations" },
    { name: "Rapid triage", category: "AI Operations" },
  ],
  track_operations: [
    { name: "Operational tracking", category: "Data Operations" },
    { name: "Consistency checking", category: "QA / Evaluation" },
  ],
  merchandising: [
    { name: "Visual quality standards", category: "QA / Evaluation" },
  ],
  cash_reconcile: [
    { name: "Data reconciliation", category: "Data Operations" },
    { name: "Detail verification", category: "Data Operations" },
  ],
  upsell: [{ name: "Customer judgment", category: "Customer Operations" }],
  visual_standards: [
    { name: "Visual quality standards", category: "QA / Evaluation" },
    { name: "Consistency checking", category: "QA / Evaluation" },
  ],
  ticket_triage: [
    { name: "Rapid triage", category: "AI Operations" },
    { name: "Categorization & labeling", category: "Data Operations" },
  ],
  write_macros: [
    { name: "Response drafting", category: "Customer Operations" },
    { name: "Copy variation", category: "AI Operations" },
  ],
  escalations: [
    { name: "Conflict de-escalation", category: "Customer Operations" },
    { name: "Judgment under policy", category: "QA / Evaluation" },
  ],
  documented_issues: [
    { name: "Failure-mode documentation", category: "QA / Evaluation" },
    { name: "Process documentation", category: "AI Operations" },
  ],
  quality_review: [
    { name: "Output review", category: "QA / Evaluation" },
    { name: "Rubric thinking", category: "QA / Evaluation" },
  ],
  chat_multitask: [
    { name: "Parallel task handling", category: "AI Operations" },
  ],
  product_knowledge: [
    { name: "Domain synthesis", category: "Research Support" },
  ],
  data_entry: [
    { name: "Data entry accuracy", category: "Data Operations" },
    { name: "Detail verification", category: "Data Operations" },
  ],
  documents_organize: [
    { name: "Information organization", category: "Data Operations" },
  ],
  vendor_coordination: [
    { name: "Stakeholder communication", category: "Project Coordination" },
  ],
  expense_tracking: [
    { name: "Data reconciliation", category: "Data Operations" },
  ],
  meeting_notes: [{ name: "Summarization", category: "Research Support" }],
  process_documentation: [
    { name: "Process documentation", category: "AI Operations" },
  ],
  calendar_triage: [
    { name: "Workflow prioritization", category: "Project Coordination" },
  ],
  route_planning: [
    { name: "Resource allocation", category: "Project Coordination" },
    { name: "Constraint planning", category: "Project Coordination" },
  ],
  track_shipments: [
    { name: "Operational tracking", category: "Data Operations" },
  ],
  quality_check_loads: [
    { name: "Detail verification", category: "Data Operations" },
    { name: "Output review", category: "QA / Evaluation" },
  ],
  lead_research: [
    { name: "Structured research", category: "Research Support" },
    { name: "Source comparison", category: "Research Support" },
  ],
  crm_hygiene: [
    { name: "Data cleanup", category: "Data Operations" },
    { name: "Categorization & labeling", category: "Data Operations" },
  ],
  outreach_writing: [{ name: "Copy variation", category: "AI Operations" }],
  objection_handling: [
    { name: "Conflict de-escalation", category: "Customer Operations" },
    { name: "Customer judgment", category: "Customer Operations" },
  ],
  pipeline_tracking: [
    { name: "Operational tracking", category: "Data Operations" },
  ],
  demo_delivery: [
    { name: "Stakeholder communication", category: "Project Coordination" },
  ],
  competitor_awareness: [
    { name: "Competitive research", category: "Research Support" },
  ],
  content_production: [
    { name: "Content production", category: "AI Operations" },
    { name: "Deadline ownership", category: "Project Coordination" },
  ],
  brand_consistency: [
    { name: "Consistency checking", category: "QA / Evaluation" },
  ],
  client_feedback: [
    { name: "Feedback synthesis", category: "Research Support" },
  ],
  project_deadlines: [
    { name: "Deadline ownership", category: "Project Coordination" },
  ],
  asset_organization: [
    { name: "Information organization", category: "Data Operations" },
  ],
  copy_variants: [{ name: "Copy variation", category: "AI Operations" }],
  research_references: [
    { name: "Structured research", category: "Research Support" },
  ],
  feedback_synthesis: [
    { name: "Feedback synthesis", category: "Research Support" },
    { name: "Theme identification", category: "Research Support" },
  ],
  debugging: [
    { name: "Failure-mode documentation", category: "QA / Evaluation" },
    { name: "Rapid triage", category: "AI Operations" },
  ],
  testing_manual: [
    { name: "Output review", category: "QA / Evaluation" },
    { name: "Test case design", category: "QA / Evaluation" },
  ],
  documentation: [
    { name: "Process documentation", category: "AI Operations" },
  ],
  data_cleanup: [
    { name: "Data cleanup", category: "Data Operations" },
    { name: "Detail verification", category: "Data Operations" },
  ],
  automation_scripts: [
    { name: "Workflow automation", category: "AI Operations" },
  ],
  requirements_gathering: [
    { name: "Structured research", category: "Research Support" },
    { name: "Stakeholder communication", category: "Project Coordination" },
  ],
  code_review: [{ name: "Output review", category: "QA / Evaluation" }],
  monitoring: [{ name: "Operational tracking", category: "Data Operations" }],
};

export const ALL_CATEGORIES: SkillCategory[] = [
  "AI Operations",
  "Project Coordination",
  "Data Operations",
  "Customer Operations",
  "QA / Evaluation",
  "Research Support",
];

export function isSkillCategory(value: unknown): value is SkillCategory {
  return (
    typeof value === "string" &&
    (ALL_CATEGORIES as string[]).includes(value)
  );
}
