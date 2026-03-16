import { TalentPool, Stat, AIInsight } from './types';

export const STATS: Stat[] = [
  { label: 'Total Talent Pools', value: 28 },
  { label: 'Total Candidates in Pools', value: '5,840' },
  { label: 'Active Campaign Pools', value: 9 },
  { label: 'High Engagement Pools', value: 14 },
];

export const TALENT_POOLS: TalentPool[] = [
  {
    id: '1',
    name: 'Software Engineers UAE',
    candidatesCount: 245,
    engagement: ['Active', 'Warm'],
    activeCampaigns: 2,
    owner: 'Jonn Samaki',
    lastUpdated: '1 hours ago',
    isAI: true,
  },
  {
    id: '2',
    name: 'Data Scientists Europe',
    candidatesCount: 290,
    engagement: ['Warm'],
    activeCampaigns: 2,
    owner: 'Jona Saronani',
    lastUpdated: '1 hours ago',
  },
  {
    id: '3',
    name: 'Product Managers India',
    candidatesCount: 245,
    engagement: ['Engaged'],
    activeCampaigns: 2,
    owner: 'John Sanah',
    lastUpdated: '1 hours ago',
  },
  {
    id: '4',
    name: 'Marketing Managers Remote',
    candidatesCount: 305,
    engagement: ['Cold'],
    activeCampaigns: 2,
    owner: 'Jona Remote',
    lastUpdated: '1 hours ago',
  },
  {
    id: '5',
    name: 'Software Engineers',
    candidatesCount: 245,
    engagement: ['Warm', 'Engaged'],
    activeCampaigns: 2,
    owner: 'Jonan Smith',
    lastUpdated: '2 hours ago',
    isAI: true,
  },
  {
    id: '6',
    name: 'Backend Engineers Dubai',
    candidatesCount: 239,
    engagement: ['Cold'],
    activeCampaigns: 2,
    owner: 'Jorn Dubai',
    lastUpdated: '1 hours ago',
  },
  {
    id: '7',
    name: 'Products Engineers',
    candidatesCount: 245,
    engagement: ['Active', 'Warm'],
    activeCampaigns: 2,
    owner: 'Jona Fianti',
    lastUpdated: '3 hours ago',
  },
  {
    id: '8',
    name: 'Recent Managers',
    candidatesCount: 107,
    engagement: ['Cold'],
    activeCampaigns: 1,
    owner: 'Jonan Smith',
    lastUpdated: '1 hours ago',
    isAI: true,
  },
];

export const AI_INSIGHTS: AIInsight[] = [
  {
    id: '1',
    text: 'Campaign "Software Engineers UAE" generating highest engagement',
    type: 'success',
    icon: 'trophy',
  },
  {
    id: '2',
    text: 'Suggested optimization: Send follow-up campaign to candidates who opened but didn\'t apply',
    type: 'warning',
    icon: 'lightbulb',
  },
  {
    id: '3',
    text: 'Recommended campaign timing: Tuesday 9 AM',
    type: 'info',
    icon: 'clock',
  },
];

export const CAMPAIGN_KPIS = [
  { label: 'Campaigns Running', value: '12', icon: 'Megaphone' },
  { label: 'Emails Sent', value: '2,450', icon: 'Mail' },
  { label: 'Open Rate', value: '64%', icon: 'TrendingUp' },
  { label: 'Click Rate', value: '38%', icon: 'MousePointer2' },
  { label: 'Candidate Responses', value: '310', icon: 'MessageCircle' },
];

export const ENGAGEMENT_BY_CHANNEL = [
  { name: 'Email', open: 45, click: 30, response: 20 },
  { name: 'LinkedIn Campaign', open: 40, click: 25, response: 15 },
  { name: 'Career Site', open: 35, click: 20, response: 10 },
  { name: 'WhatsApp', open: 25, click: 15, response: 8 },
  { name: 'Chatbot', open: 15, click: 10, response: 5 },
];

export const SOURCE_ATTRIBUTION = [
  { name: 'LinkedIn Ads', applications: 75, hires: 25 },
  { name: 'Referral', applications: 65, hires: 35 },
  { name: 'Career Site', applications: 45, hires: 15 },
  { name: 'Talent Pool Campaign', applications: 35, hires: 10 },
];

export const REMARKETING_DATA = [
  { name: 'Day 1', value: 10 },
  { name: 'Day 5', value: 25 },
  { name: 'Day 10', value: 15 },
  { name: 'Day 15', value: 45 },
  { name: 'Day 20', value: 30 },
  { name: 'Day 25', value: 60 },
  { name: 'Day 30', value: 50 },
];
