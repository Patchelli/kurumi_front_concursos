import { HttpMethod } from '../enum/httpMethod.enum';
import { clientRequest } from './base/httpHandler.service';

export type TrajectoryMetric = 'SimpleAccuracyPercentage' | 'Points';
export type TrajectoryProjection = { kind:string; deadline:string|null; projectedScore:number|null; requiredWeeklyTrend:number|null; available:boolean; reasons:string[] };
export type TrajectoryAreaEvidence = { assessmentId:number; date:string; totalQuestions:number; correctAnswers:number; voidedQuestions:number; accuracy:number|null };
export type TrajectoryBayesianEstimate = { hasEvidence:boolean; priorAlpha:number; priorBeta:number; posteriorAlpha:number|null; posteriorBeta:number|null; posteriorMean:number|null; methodVersion:string; assumption:string };
export type TrajectoryRecentPerformance = { accuracy:number|null; assessmentCount:number; rule:string; isSufficient:boolean };
export type TrajectoryArea = { knowledgeAreaId:number; title:string; history:TrajectoryAreaEvidence[]; validQuestions:number; correctAnswers:number; lastEvidenceDate:string|null; estimatedAccuracy:number|null; warnings:string[]; bayesian:TrajectoryBayesianEstimate; lastObservedAccuracy:number|null; recent:TrajectoryRecentPerformance };
export type TrajectoryGeneralEstimate = { accuracy:number|null; coverage:number|null; isPartial:boolean; areasWithEvidence:number[]; areasWithoutEvidence:number[]; warnings:string[] };
export type TrajectoryAssessment = { id:number; date:string; score:number; scope:string; coveredAreaIds:number[]; missingAreaIds:number[] };
export type TrajectoryCalculationExplanation = { methodVersion:string; calculationDate:string; minimumPoints:number; minimumDays:number; maximumAgeDays:number; inclusionCriterion:string; formula:string; pointsUsed:{date:string;accuracy:number;weeksSinceFirst:number;isReconstructed:boolean}[]; trendBaseToday:number|null; weeklyTrend:number|null; isProjectionAvailable:boolean; unavailableReason:string|null };
export type JourneyTrajectory = { journeyId:number; metric:TrajectoryMetric|null; referenceValue:number|null; maximumScore:number|null; examDate:string|null; personalDeadline:string|null; lastObservedScore:number|null; lastAssessmentDate:string|null; estimatedTodayScore:number|null; weeklyTrend:number|null; estimatedGoalDate:string|null; projections:TrajectoryProjection[]; assessments:TrajectoryAssessment[]; areas:TrajectoryArea[]; generalEstimate:TrajectoryGeneralEstimate; generalEstimateHistory:{date:string;accuracy:number|null;coverage:number|null;isPartial:boolean;isReconstructed:boolean}[]; reasons:string[]; warnings:string[]; calculationExplanation:TrajectoryCalculationExplanation };
export type JourneyTrajectoryGoal = { journeyId:number; metric:TrajectoryMetric; referenceValue:number; maximumScore:number|null; personalDeadline:string|null };
const find=(journeyId:number)=>clientRequest<JourneyTrajectory>({url:'/journey-trajectory',method:HttpMethod.Get,axiosConfig:{params:{journeyId}}});
const saveGoal=(body:JourneyTrajectoryGoal)=>clientRequest<boolean>({url:'/journey-trajectory/goal',method:HttpMethod.Put,body});
export const journeyTrajectoryService={find,saveGoal};
