import { HttpMethod } from '../enum/httpMethod.enum';
import { clientRequest } from './base/httpHandler.service';

export type GroupMinimumMetric = 'SimpleAccuracyPercentage' | 'WeightedScorePercentage';
export type JourneySubjectGroup = { id:number; journeyId:number; name:string; order:number; minimumPercentage:number|null; minimumMetric:GroupMinimumMetric; areas:{knowledgeAreaId:number;title:string;expectedQuestions:number|null}[] };
export type JourneySubjectGroupSave = { journeyId:number; name:string; order:number; minimumPercentage:number|null; minimumMetric:GroupMinimumMetric; knowledgeAreaIds:number[] };
export type GroupAssessmentResult = { groupId:number;groupName:string;metric:GroupMinimumMetric;minimumPercentage:number|null;registeredQuestions:number;validQuestions:number;correctAnswers:number;simpleAccuracy:number|null;weightedScorePercentage:number|null;differenceToMinimum:number|null;scope:string;status:string;evaluatedAreaIds:number[];missingAreaIds:number[];reasons:string[] };
export type GroupHistory = { groupId:number; groupName:string; points:{assessmentId:number;date:string;accuracy:number|null;validQuestions:number;scope:string;status:string}[] };

const list=(journeyId:number)=>clientRequest<JourneySubjectGroup[]>({url:'/journey-subject-groups',method:HttpMethod.Get,axiosConfig:{params:{journeyId}}});
const create=(body:JourneySubjectGroupSave)=>clientRequest<JourneySubjectGroup>({url:'/journey-subject-groups',method:HttpMethod.Post,body});
const update=(id:number,body:JourneySubjectGroupSave)=>clientRequest<JourneySubjectGroup>({url:`/journey-subject-groups/${id}`,method:HttpMethod.Put,body});
const remove=(id:number)=>clientRequest<boolean>({url:`/journey-subject-groups/${id}`,method:HttpMethod.Delete});
const results=(journeyId:number,assessmentId:number)=>clientRequest<GroupAssessmentResult[]>({url:'/journey-subject-groups/assessment-results',method:HttpMethod.Get,axiosConfig:{params:{journeyId,assessmentId}}});
const history=(journeyId:number)=>clientRequest<GroupHistory[]>({url:'/journey-subject-groups/history',method:HttpMethod.Get,axiosConfig:{params:{journeyId}}});
export const journeySubjectGroupService={list,create,update,remove,results,history};
