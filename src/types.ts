export interface TalentPool {
  id: string;
  name: string;
  candidatesCount: number;
  engagement: ('Active' | 'Warm' | 'Engaged' | 'Cold')[];
  activeCampaigns: number;
  owner: string;
  lastUpdated: string;
  isAI?: boolean;
}

export interface Stat {
  label: string;
  value: string | number;
}

export interface AIInsight {
  id: string;
  text: string;
  type?: 'success' | 'warning' | 'info';
  icon?: 'trophy' | 'lightbulb' | 'clock';
}

export interface CampaignKPI {
  label: string;
  value: string | number;
  icon: any;
}
