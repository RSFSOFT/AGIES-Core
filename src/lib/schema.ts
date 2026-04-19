import { z } from 'zod';

// Core entity IDs
export const AccountIdSchema = z.string().startsWith('ACCT-');
export const CampaignIdSchema = z.string().startsWith('CAMP-');

// Enums
export const DecisionActionSchema = z.enum(['FIX', 'SCALE', 'MONITOR', 'IGNORE']);
export const RiskLevelSchema = z.enum(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']);

// 1. Event Detection Schema
export const AnomalyEventSchema = z.object({
  eventId: z.string().uuid(),
  timestamp: z.string().datetime(),
  accountId: AccountIdSchema,
  campaignId: CampaignIdSchema,
  type: z.enum(['CPC_SPIKE', 'BUDGET_DROP', 'WASTE_TRAFFIC', 'CONVERSION_DROP']),
  metricDelta: z.number(), // e.g., +1.45 (145% increase)
  rawMetrics: z.any(),
  status: z.enum(['NEW', 'PROCESSED', 'NEEDS_CLARIFICATION']),
});

export type AnomalyEvent = z.infer<typeof AnomalyEventSchema>;

// 2. Intelligence Analyst Output Schema
export const IntelReportSchema = z.object({
  eventId: z.string().uuid(),
  historicalPatternMatch: z.number().min(0).max(1),
  clientRiskTolerance: RiskLevelSchema,
  memoryInsights: z.array(z.string()),
  recommendedStrategy: z.string(),
  confidenceScore: z.number().min(0).max(1),
});

export type IntelReport = z.infer<typeof IntelReportSchema>;

// 3. Decision Engine Output Schema
export const DecisionSchema = z.object({
  decisionId: z.string().uuid(),
  eventId: z.string().uuid(),
  action: DecisionActionSchema,
  targetChanges: z.any(), // e.g. { negativeKeywords: ['cheap', 'free'] }
  justification: z.string(),
});

export type Decision = z.infer<typeof DecisionSchema>;

// 4. Forecast Output Schema
export const ForecastSchema = z.object({
  decisionId: z.string().uuid(),
  simulatedCostImpact: z.number(), // Dollar amount change
  simulatedConversionImpact: z.number(), // Estimated conversions generated/lost
  assessedRiskLevel: RiskLevelSchema,
  simulatedRollbackEffort: z.enum(['TRIVIAL', 'MODERATE', 'COMPLEX', 'IRREVERSIBLE']),
});

export type Forecast = z.infer<typeof ForecastSchema>;

// 5. Safety Governor Output Schema (HIGHEST AUTHORITY)
export const SafetyApprovalSchema = z.object({
  decisionId: z.string().uuid(),
  approved: z.boolean(),
  sandboxOnly: z.boolean(),
  reason: z.string(),
});

export type SafetyApproval = z.infer<typeof SafetyApprovalSchema>;

// Logging / Global State Schema
export const SystemLogSchema = z.object({
  timestamp: z.string().datetime(),
  agent: z.string(),
  actionContext: z.string(),
  payload: z.any(),
});

export type SystemLog = z.infer<typeof SystemLogSchema>;
