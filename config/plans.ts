import { Plan } from "@prisma/client";

interface PlanLimits {
  maxProjects: number;
  maxGenerationsPerMonth: number;
  canExport: boolean;
  canPublish: boolean;
  canCustomDomain: boolean;
  canPremiumTemplates: boolean;
}

export const PLAN_LIMITS: Record<Plan, PlanLimits> = {
  FREE: {
    maxProjects: 1,
    maxGenerationsPerMonth: 3,
    canExport: false,
    canPublish: false,
    canCustomDomain: false,
    canPremiumTemplates: false,
  },
  PRO: {
    maxProjects: -1, // unlimited
    maxGenerationsPerMonth: 50,
    canExport: true,
    canPublish: true,
    canCustomDomain: false,
    canPremiumTemplates: true,
  },
  BUSINESS: {
    maxProjects: -1, // unlimited
    maxGenerationsPerMonth: -1, // unlimited
    canExport: true,
    canPublish: true,
    canCustomDomain: true,
    canPremiumTemplates: true,
  },
};

export function canCreateProject(plan: Plan, currentProjectCount: number): boolean {
  const limits = PLAN_LIMITS[plan];
  if (limits.maxProjects === -1) return true;
  return currentProjectCount < limits.maxProjects;
}

export function canGenerate(plan: Plan, generationsThisMonth: number): boolean {
  const limits = PLAN_LIMITS[plan];
  if (limits.maxGenerationsPerMonth === -1) return true;
  return generationsThisMonth < limits.maxGenerationsPerMonth;
}
