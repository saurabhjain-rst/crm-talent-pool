/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  UsersRound, 
  Megaphone, 
  Zap, 
  GitBranch, 
  BarChart3, 
  Share2, 
  Settings, 
  Search, 
  Bell, 
  Plus,
  ChevronDown,
  MoreVertical,
  MapPin,
  Cpu,
  Mail,
  Sparkles,
  Clock,
  MessageSquare,
  LogOut,
  Ban,
  Brain,
  Rocket,
  Download,
  HelpCircle,
  FileText,
  UserPlus,
  UserCheck,
  Send,
  MoreHorizontal,
  ArrowRight,
  ArrowLeft,
  Target,
  Bot,
  Info,
  CheckCheck,
  Paperclip,
  Calendar,
  Smile,
  Briefcase,
  MousePointer2,
  Globe,
  MessageCircle,
  User,
  Filter,
  TrendingUp,
  AlertTriangle,
  Columns,
  Linkedin,
  Phone,
  ChevronRight,
  Trophy,
  Lightbulb,
  BookOpen,
  Copy,
  Save,
  Edit,
  CheckCircle,
  Check,
  ExternalLink,
  X,
  Trash2,
} from 'lucide-react';
import { motion } from 'motion/react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  LineChart, Line, AreaChart, Area, PieChart as RePieChart, Pie, Cell,
  ComposedChart
} from 'recharts';
import { STATS, TALENT_POOLS, AI_INSIGHTS, CAMPAIGN_KPIS, ENGAGEMENT_BY_CHANNEL, SOURCE_ATTRIBUTION, REMARKETING_DATA } from './constants';
import { TalentPool } from './types';
import { AiAvatar } from './components/AiAvatar';
import { CANDIDATES, parsePrompt, filterCandidates, generateCampaignMessage } from './data/candidates';
import type { ParsedFilters, Candidate } from './data/candidates';

const SidebarItem: React.FC<{ icon: any, label: string, active?: boolean, activeColor?: string, hasDot?: boolean }> = ({ icon: Icon, label, active = false, activeColor = 'blue', hasDot = false }) => {
  const activeStyles = {
    blue: 'bg-blue-50 text-blue-600 border-l-4 border-blue-600',
    teal: 'bg-teal-50 text-teal-600 border-l-4 border-teal-600',
    mint: 'bg-[#e6f7f4] text-[#0d9488] border-r-4 border-[#0d9488]',
  };
  
  return (
    <div className={`flex items-center justify-between px-4 py-3 cursor-pointer transition-colors ${active ? activeStyles[activeColor as keyof typeof activeStyles] : 'text-slate-600 hover:bg-slate-50'}`}>
      <div className="flex items-center gap-3">
        <Icon size={20} />
        <span className="font-medium">{label}</span>
      </div>
      {hasDot && !active && (
        <div className="w-2 h-2 bg-[#5eead4] rounded-full"></div>
      )}
    </div>
  );
};

const StatCard: React.FC<{ label: string, value: string | number }> = ({ label, value }) => (
  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-2">
    <span className="text-slate-500 text-sm font-medium">{label}</span>
    <span className="text-3xl font-bold text-slate-900">{value}</span>
  </div>
);

const EngagementBadge: React.FC<{ type: string }> = ({ type }) => {
  const colors: Record<string, string> = {
    Active: 'bg-emerald-100 text-emerald-700',
    Warm: 'bg-orange-100 text-orange-700',
    Engaged: 'bg-blue-100 text-blue-700',
    Cold: 'bg-slate-100 text-slate-600',
  };
  return (
    <span className={`px-2 py-0.5 rounded text-xs font-semibold ${colors[type] || 'bg-slate-100'}`}>
      {type}
    </span>
  );
};

const TalentPoolCard: React.FC<{ pool: TalentPool; onLaunchCampaign?: () => void }> = ({ pool, onLaunchCampaign }) => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4"
  >
    <div className="flex justify-between items-start">
      <h3 className="font-bold text-slate-900 text-lg leading-tight">{pool.name}</h3>
      {pool.isAI && (
        <div className="flex items-center gap-1 bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border border-blue-100">
          <Cpu size={10} />
          AI
        </div>
      )}
    </div>

    <div className="space-y-2 text-sm text-slate-600">
      <div className="flex items-center gap-2">
        <Users size={16} className="text-slate-400" />
        <span>{pool.candidatesCount} Candidates</span>
      </div>
      <div className="flex items-center gap-2">
        <Zap size={16} className="text-slate-400" />
        <div className="flex gap-1">
          <span>Engagement</span>
          {pool.engagement.map((e, idx) => <EngagementBadge key={`${pool.id}-${e}-${idx}`} type={e} />)}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Megaphone size={16} className="text-slate-400" />
        <span>{pool.activeCampaigns} Active Campaigns</span>
      </div>
    </div>

    <div className="pt-2 border-t border-slate-100">
      <p className="text-xs text-slate-500">Pool owner: <span className="font-medium text-slate-700">{pool.owner}</span></p>
      <p className="text-xs text-slate-400">Last updated: {pool.lastUpdated}</p>
    </div>

    <div className="grid grid-cols-3 gap-2 mt-auto">
      <button className="px-2 py-1.5 text-xs font-semibold border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors">View Pool</button>
      <button onClick={onLaunchCampaign} className="px-2 py-1.5 text-xs font-semibold border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors">Launch Campaign</button>
      <button className="px-2 py-1.5 text-xs font-semibold border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors">Edit Pool</button>
    </div>
  </motion.div>
);

const FilterButton: React.FC<{ label: string }> = ({ label }) => (
  <button className="flex items-center gap-2 px-3 py-1.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50">
    {label}
    <ChevronDown size={14} />
  </button>
);

export default function App() {
  const [currentTab, setCurrentTab] = useState<'talent-pools' | 'campaigns' | 'automation' | 'pipeline' | 'engagement' | 'ai-assistant' | 'analytics' | 'candidate-profile' | 'candidates' | 'campaign-intelligence' | 'admin-settings'>('admin-settings');
  const [previousTab, setPreviousTab] = useState<string>('pipeline');
  const [selectedCandidate, setSelectedCandidate] = useState<any>(null);

  const [globalPools, setGlobalPools] = React.useState<any[]>([
    { id:'gp1', name:'Software Engineers UAE',    candidatesCount:245, engagement:['Active','Warm'],    activeCampaigns:2, owner:'Jonn Samaki',  lastUpdated:'1 hour ago',  isAI:false, location:'Abu Dhabi', skills:['Software Engineering','Python'],      minExperience:5 },
    { id:'gp2', name:'Data Scientists Europe',    candidatesCount:290, engagement:['Warm'],             activeCampaigns:2, owner:'Jona Saronani',lastUpdated:'1 hour ago',  isAI:false, location:'Dubai',     skills:['Data Science','Python','ML'],          minExperience:5 },
    { id:'gp3', name:'Product Managers India',    candidatesCount:245, engagement:['Engaged'],          activeCampaigns:2, owner:'John Sanah',   lastUpdated:'1 hour ago',  isAI:false, location:'Abu Dhabi', skills:['Product Management','Agile'],          minExperience:5 },
    { id:'gp4', name:'Backend Engineers Dubai',   candidatesCount:239, engagement:['Cold'],             activeCampaigns:2, owner:'Jorn Dubai',   lastUpdated:'1 hour ago',  isAI:false, location:'Dubai',     skills:['Java','Node.js','Backend'],            minExperience:5 },
    { id:'gp5', name:'Marketing Managers Remote', candidatesCount:305, engagement:['Cold'],             activeCampaigns:2, owner:'Jona Remote',  lastUpdated:'1 hour ago',  isAI:false, location:'Remote',    skills:['Marketing','Management'],             minExperience:5 },
    { id:'gp6', name:'Software Engineers',        candidatesCount:245, engagement:['Warm','Engaged'],   activeCampaigns:2, owner:'Jonan Smith',  lastUpdated:'2 hours ago', isAI:true,  location:'Abu Dhabi', skills:['Software Engineering'],               minExperience:5 },
    { id:'gp7', name:'Recent Managers',           candidatesCount:107, engagement:['Cold'],             activeCampaigns:1, owner:'Jonan Smith',  lastUpdated:'1 hour ago',  isAI:true,  location:'Dubai',     skills:['Management','Leadership'],            minExperience:5 },
  ]);
  const [selectedPoolIdForCampaign, setSelectedPoolIdForCampaign] = React.useState<string>('gp1');
  const [globalCampaignHistory, setGlobalCampaignHistory] = React.useState<Array<{
    id: string; poolName: string; subject: string;
    audienceCount: number; location: string; sentAt: string;
    status: 'Sent' | 'Draft' | 'Scheduled';
  }>>([
    { id:'h1', poolName:'Software Engineers – Abu Dhabi', subject:'Exciting Software Engineering Opportunities in Abu Dhabi', audienceCount:23, location:'Abu Dhabi', sentAt:'2 days ago', status:'Sent' },
    { id:'h2', poolName:'Cloud Architects – UAE',         subject:'Cloud Architecture Roles – Top UAE Opportunities',        audienceCount:8,  location:'Dubai',     sentAt:'5 days ago', status:'Sent' },
  ]);

  const handleViewProfile = (candidate: any) => {
    setPreviousTab(currentTab);
    setSelectedCandidate(candidate);
    setCurrentTab('candidate-profile');
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 flex items-center justify-center bg-[#088395] rounded-xl">
            <span className="text-white font-black text-xl italic">RST</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[13px] font-bold tracking-tight text-slate-900 leading-none">Recruitment Smart</span>
            <span className="text-[11px] text-slate-500 font-medium">Technologies (RST)</span>
          </div>
        </div>

        <nav className="flex-1 mt-4">
          <div onClick={() => setCurrentTab('pipeline')}>
            <SidebarItem icon={LayoutDashboard} label="Dashboard" active={currentTab === 'pipeline'} />
          </div>
          <div onClick={() => setCurrentTab('candidates')}>
            <SidebarItem icon={Users} label="Candidates" active={currentTab === 'candidates'} hasDot />
          </div>
          <div onClick={() => setCurrentTab('talent-pools')}>
            <SidebarItem icon={UsersRound} label="Talent Pools" active={currentTab === 'talent-pools'} activeColor="mint" />
          </div>
          <div onClick={() => setCurrentTab('campaigns')}>
            <SidebarItem icon={Megaphone} label="Campaigns" active={currentTab === 'campaigns'} hasDot />
          </div>
          <div onClick={() => setCurrentTab('automation')}>
            <SidebarItem icon={Zap} label="Automation" active={currentTab === 'automation'} activeColor="teal" hasDot />
          </div>
          <div onClick={() => setCurrentTab('pipeline')}>
            <SidebarItem icon={GitBranch} label="Pipeline" active={currentTab === 'pipeline'} />
          </div>
          <div onClick={() => setCurrentTab('analytics')}>
            <SidebarItem icon={BarChart3} label="Analytics" active={currentTab === 'analytics'} hasDot />
          </div>
          <div onClick={() => setCurrentTab('ai-assistant')}>
            <SidebarItem icon={Sparkles} label="AI Assistant" active={currentTab === 'ai-assistant'} activeColor="mint" />
          </div>
          <div onClick={() => setCurrentTab('engagement')}>
            <SidebarItem icon={MessageSquare} label="Engagement Hub" active={currentTab === 'engagement'} />
          </div>
          <div onClick={() => setCurrentTab('admin-settings')}>
            <SidebarItem icon={Settings} label="Admin Settings" active={currentTab === 'admin-settings'} activeColor="teal" />
          </div>
        </nav>

        <div className="mt-auto p-4 border-t border-slate-100">
          <SidebarItem icon={LogOut} label="Logout" />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar - Only for views without internal headers */}
        {(currentTab === 'talent-pools' || currentTab === 'campaigns') && (
          <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between shrink-0">
            <h1 className="text-xl font-bold text-slate-900">
              {currentTab === 'talent-pools' ? 'Talent Pools' : 'Create AI Campaign'}
            </h1>
            
            <div className="flex items-center gap-6">
              <div className="relative w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Global Search" 
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
              
              <div className="flex items-center gap-4">
                <div className="relative cursor-pointer text-slate-600 hover:text-slate-900">
                  <Bell size={22} />
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white">1</span>
                </div>
                <div className="flex items-center gap-2 cursor-pointer">
                  <AiAvatar seed="top-bar-user" name="Alex Rivera" className="w-8 h-8" />
                  <ChevronDown size={14} className="text-slate-400" />
                </div>
              </div>
            </div>
          </header>
        )}

        {/* Dynamic View */}
        {currentTab === 'talent-pools' && (
          <TalentPoolsView
            pools={globalPools}
            onLaunchCampaign={(poolId: string) => {
              setSelectedPoolIdForCampaign(poolId);
              setCurrentTab('campaigns');
            }}
            onCreatePool={() => setCurrentTab('ai-assistant')}
            onDeletePool={(poolId: string) => {
              setGlobalPools(prev => prev.filter(p => p.id !== poolId));
              if (selectedPoolIdForCampaign === poolId) {
                const remaining = globalPools.filter(p => p.id !== poolId);
                if (remaining.length > 0) setSelectedPoolIdForCampaign(remaining[0].id);
              }
            }}
          />
        )}
        {currentTab === 'campaigns' && (
          <CampaignsView
            pools={globalPools.map((p: any) => ({
              ...p,
              count: p.candidatesCount,
              engagement: Array.isArray(p.engagement) ? p.engagement[0] : p.engagement,
            }))}
            selectedPoolId={selectedPoolIdForCampaign}
            onPoolSelect={setSelectedPoolIdForCampaign}
            onCampaignLaunched={(campaign: any) => {
              setGlobalCampaignHistory(prev => [campaign, ...prev]);
              setGlobalPools(prev => prev.map(pool =>
                pool.id === (campaign.poolId || selectedPoolIdForCampaign)
                  ? { ...pool, activeCampaigns: pool.activeCampaigns + 1, lastUpdated: 'Just now' }
                  : pool
              ));
            }}
          />
        )}
        {currentTab === 'automation' && <AutomationView />}
        {currentTab === 'pipeline' && <PipelineView onCandidateClick={handleViewProfile} />}
        {currentTab === 'engagement' && <EngagementHubView />}
        {currentTab === 'ai-assistant' && (
          <AiAssistantView
            onPoolCreated={(newPool: any) => {
              setGlobalPools(prev => [{
                id: `ai-${Date.now()}`,
                name: newPool.name,
                candidatesCount: newPool.candidateCount || newPool.count || 0,
                engagement: ['Active'],
                activeCampaigns: 0,
                owner: 'AI Assistant',
                lastUpdated: 'Just now',
                isAI: true,
                location: newPool.filters?.location || newPool.location || 'UAE',
                skills: newPool.filters?.skills || newPool.skills || [],
                minExperience: newPool.filters?.minExperience || newPool.minExperience || 0,
              }, ...prev]);
            }}
            onLaunchCampaignForPool={(poolName: string) => {
              const found = globalPools.find((p: any) => p.name === poolName);
              if (found) setSelectedPoolIdForCampaign(found.id);
              setCurrentTab('campaigns');
            }}
          />
        )}
        {currentTab === 'analytics' && <AnalyticsView />}
        {currentTab === 'admin-settings' && <AdminSettingsView />}
        {currentTab === 'campaign-intelligence' && <CampaignIntelligenceView />}
        {currentTab === 'candidates' && <CandidateProfileView candidate={null} onBack={() => setCurrentTab('pipeline')} />}
        {currentTab === 'candidate-profile' && <CandidateProfileView candidate={selectedCandidate} onBack={() => setCurrentTab(previousTab as any)} />}
      </main>
    </div>
  );
}

const AutomationView = () => {
  return (
    <div className="flex-1 flex overflow-hidden bg-[#f8fafc]">
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between shrink-0">
          <h1 className="text-2xl font-bold text-slate-800">Automation Workflows</h1>
          
          <div className="flex items-center gap-4">
            <div className="relative w-[450px]">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input 
                type="text" 
                placeholder="Search automation workflows..." 
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20"
              />
            </div>
            
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-6 py-3 bg-[#088395] text-white rounded-xl font-bold text-sm hover:bg-[#077282] transition-colors shadow-sm">
                <Plus size={20} /> Create Workflow
              </button>
              <button className="flex items-center gap-2 px-6 py-3 border-2 border-[#088395] text-[#088395] rounded-xl font-bold text-sm hover:bg-teal-50 transition-colors">
                <Download size={20} /> Import Workflow Template
              </button>
              
              <div className="flex items-center gap-4 ml-4">
                <div className="relative p-2 hover:bg-slate-100 rounded-full cursor-pointer transition-colors">
                  <Bell size={24} className="text-slate-600" />
                  <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-slate-200 overflow-hidden cursor-pointer">
                  <AiAvatar seed="automation-user" name="Alex Rivera" className="w-full h-full" size={80} />
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Canvas */}
        <div className="flex-1 overflow-auto p-10 relative bg-[#f0f9ff]">
          {/* Blueprint Grid */}
          <div className="absolute inset-0 pointer-events-none opacity-40" 
               style={{ 
                 backgroundImage: 'linear-gradient(#bae6fd 1px, transparent 1px), linear-gradient(90deg, #bae6fd 1px, transparent 1px)', 
                 backgroundSize: '40px 40px' 
               }}>
          </div>
          
          <div className="relative w-full h-full min-h-[750px] border-2 border-slate-200 rounded-[40px] bg-white/60 backdrop-blur-md shadow-2xl overflow-hidden">
            {/* SVG Connectors */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
              <defs>
                <marker id="arrowhead-teal" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                  <polygon points="0 0, 10 3.5, 0 7" fill="#088395" />
                </marker>
              </defs>
              
              {/* Start to Decision */}
              <path d="M 260 380 L 320 380" stroke="#088395" strokeWidth="4" fill="none" markerEnd="url(#arrowhead-teal)" />
              
              {/* Decision to Branches */}
              <path d="M 400 380 L 440 380 L 440 150 L 460 150" stroke="#088395" strokeWidth="4" fill="none" markerEnd="url(#arrowhead-teal)" />
              <path d="M 400 380 L 440 380 L 440 300 L 460 300" stroke="#088395" strokeWidth="4" fill="none" markerEnd="url(#arrowhead-teal)" />
              <path d="M 400 380 L 440 380 L 440 460 L 460 460" stroke="#088395" strokeWidth="4" fill="none" markerEnd="url(#arrowhead-teal)" />
              <path d="M 400 380 L 440 380 L 440 610 L 460 610" stroke="#088395" strokeWidth="4" fill="none" markerEnd="url(#arrowhead-teal)" />

              {/* Branch to Action */}
              <path d="M 600 150 L 630 150" stroke="#088395" strokeWidth="4" fill="none" markerEnd="url(#arrowhead-teal)" />
              <path d="M 600 300 L 630 300" stroke="#088395" strokeWidth="4" fill="none" markerEnd="url(#arrowhead-teal)" />
              <path d="M 600 460 L 630 460" stroke="#088395" strokeWidth="4" fill="none" markerEnd="url(#arrowhead-teal)" />
              <path d="M 600 610 L 630 610" stroke="#088395" strokeWidth="4" fill="none" markerEnd="url(#arrowhead-teal)" />
            </svg>

            {/* Nodes */}
            {/* Start Node */}
            <div className="absolute left-[60px] top-[330px] w-52 h-28 bg-white border-4 border-emerald-500 rounded-3xl shadow-xl flex flex-col items-center justify-center text-center p-5 z-10">
              <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 mb-2">
                <Cpu size={28} />
              </div>
              <span className="text-sm font-bold text-slate-800 leading-tight">Candidate Added to Talent Pool</span>
            </div>

            {/* Decision Node */}
            <div className="absolute left-[320px] top-[330px] w-24 h-24 flex items-center justify-center z-10">
              <div className="w-20 h-20 bg-white border-4 border-amber-400 rotate-45 flex items-center justify-center shadow-xl">
                <div className="-rotate-45 flex flex-col items-center">
                  <HelpCircle size={32} className="text-amber-500" />
                </div>
              </div>
              <div className="absolute top-24 text-xs font-bold text-slate-800 whitespace-nowrap bg-white/80 px-2 py-0.5 rounded-full">Candidate Action?</div>
            </div>

            {/* Condition Nodes */}
            <div className="absolute left-[460px] top-[100px] w-36 h-24 bg-white border-2 border-slate-100 rounded-3xl shadow-lg flex flex-col items-center justify-center p-4 z-10">
              <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-500 mb-1">
                <Mail size={22} />
              </div>
              <span className="text-xs font-bold text-slate-700">Opened Email</span>
            </div>

            <div className="absolute left-[460px] top-[250px] w-36 h-24 bg-white border-2 border-slate-100 rounded-3xl shadow-lg flex flex-col items-center justify-center p-4 z-10">
              <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-500 mb-1">
                <Clock size={22} />
              </div>
              <span className="text-xs font-bold text-slate-700">No Response (3 Days)</span>
            </div>

            <div className="absolute left-[460px] top-[410px] w-36 h-24 bg-white border-2 border-slate-100 rounded-3xl shadow-lg flex flex-col items-center justify-center p-4 z-10">
              <div className="w-10 h-10 bg-teal-50 rounded-full flex items-center justify-center text-teal-500 mb-1">
                <MessageSquare size={22} />
              </div>
              <span className="text-xs font-bold text-slate-700">Interested Reply</span>
            </div>

            <div className="absolute left-[460px] top-[560px] w-36 h-24 bg-white border-2 border-slate-100 rounded-3xl shadow-lg flex flex-col items-center justify-center p-4 z-10">
              <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center text-red-500 mb-1">
                <Ban size={22} />
              </div>
              <span className="text-xs font-bold text-slate-700">Unsubscribe</span>
            </div>

            {/* Action Nodes */}
            <div className="absolute left-[630px] top-[100px] w-48 h-24 bg-white border-2 border-slate-50 rounded-3xl shadow-lg flex flex-col items-center justify-center p-4 z-10">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 mb-1">
                <Mail size={22} />
              </div>
              <span className="text-xs font-bold text-slate-700 text-center">Send Follow-up Email</span>
            </div>

            <div className="absolute left-[630px] top-[250px] w-48 h-24 bg-white border-2 border-slate-50 rounded-3xl shadow-lg flex flex-col items-center justify-center p-4 z-10">
              <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center text-amber-600 mb-1">
                <Bell size={22} />
              </div>
              <span className="text-xs font-bold text-slate-700 text-center">Send Reminder Message</span>
            </div>

            <div className="absolute left-[630px] top-[410px] w-48 h-24 bg-white border-2 border-slate-50 rounded-3xl shadow-lg flex flex-col items-center justify-center p-4 z-10">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 mb-1">
                <UserCheck size={22} />
              </div>
              <span className="text-xs font-bold text-slate-700 text-center leading-tight">Move Candidate to Engaged Stage</span>
            </div>

            <div className="absolute left-[630px] top-[560px] w-48 h-24 bg-white border-2 border-slate-50 rounded-3xl shadow-lg flex flex-col items-center justify-center p-4 z-10">
              <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white mb-1">
                <Ban size={22} />
              </div>
              <span className="text-xs font-bold text-slate-700">Stop Communication</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Sidebar */}
      <aside className="w-[420px] bg-white border-l border-slate-200 p-8 overflow-y-auto space-y-12 shrink-0">
        {/* AI Suggestions */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 text-slate-800">
            <div className="w-10 h-10 bg-slate-100 rounded-2xl flex items-center justify-center">
              <Brain size={24} className="text-slate-600" />
            </div>
            <h2 className="font-bold text-sm uppercase tracking-[0.2em] text-slate-500">AI Workflow Suggestions</h2>
          </div>
          
          <div className="space-y-4">
            {[
              { title: "AI Suggestions for low-engagement candidates", icon: Brain, color: "text-red-400" },
              { title: "Recommended follow-up sequence for Software Engineer campaign", icon: Rocket, color: "text-orange-400" },
              { title: "Optimize campaign timing based on historical engagement data", icon: Brain, color: "text-red-400" }
            ].map((suggestion, idx) => (
              <div key={idx} className="p-6 bg-white border border-slate-100 rounded-[32px] shadow-sm flex items-center gap-5 hover:border-teal-200 hover:shadow-md transition-all cursor-pointer group">
                <p className="text-sm font-bold text-slate-700 leading-relaxed flex-1">{suggestion.title}</p>
                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center group-hover:bg-teal-50 transition-colors shrink-0">
                  <suggestion.icon size={28} className={suggestion.color} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Workflow Templates */}
        <div className="space-y-8">
          <div className="flex items-center gap-3 text-slate-800">
            <div className="w-10 h-10 bg-slate-100 rounded-2xl flex items-center justify-center">
              <BookOpen size={24} className="text-slate-600" />
            </div>
            <h2 className="font-bold text-sm uppercase tracking-[0.2em] text-slate-500">Workflow Templates</h2>
          </div>
          
          <div className="grid grid-cols-1 gap-8">
            {[
              { title: "Candidate Engagement Follow-up", image: "https://picsum.photos/seed/automation-1/600/400" },
              { title: "Talent Pool Nurture Campaign", image: "https://picsum.photos/seed/automation-2/600/400" },
              { title: "Interview Scheduling Workflow", image: "https://picsum.photos/seed/automation-3/600/400" },
              { title: "Notion Integration Workflow", image: "https://picsum.photos/seed/automation-4/600/400" }
            ].map((template, idx) => (
              <div key={idx} className="bg-white border border-slate-200 rounded-[40px] p-8 flex flex-col gap-6 shadow-sm hover:shadow-xl transition-all cursor-pointer group">
                <h3 className="text-xl font-bold text-slate-800 leading-tight">{template.title}</h3>
                
                <div className="aspect-[16/9] bg-[#f0f9fa] rounded-[32px] border border-[#e0f2f1] overflow-hidden relative group-hover:border-teal-200 transition-colors">
                   <div className="absolute inset-4 rounded-[24px] overflow-hidden bg-white/60 backdrop-blur-sm flex items-center justify-center border border-white/40 shadow-inner">
                      <img 
                        src={template.image} 
                        alt={template.title} 
                        className="w-full h-full object-cover opacity-80 mix-blend-multiply group-hover:scale-105 transition-transform duration-500" 
                        referrerPolicy="no-referrer"
                      />
                   </div>
                </div>

                <div className="space-y-4 pt-2">
                  <button className="w-full py-5 bg-[#088395] text-white text-lg font-bold rounded-[24px] hover:bg-[#077282] transition-all shadow-xl shadow-teal-900/10 active:scale-[0.98]">
                    Use Template
                  </button>
                  <div className="text-center">
                    <button className="text-base font-bold text-[#088395] hover:text-[#077282] transition-colors">
                      Preview Workflow
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
};

const PipelineView: React.FC<{ onCandidateClick: (candidate: any) => void }> = ({ onCandidateClick }) => {
  const pipelineHealthData = [
    { name: 'Sourced', value: 150, fill: '#1a6b87' },
    { name: 'Screening', value: 120, fill: '#2389a3' },
    { name: 'Interview', value: 85, fill: '#2da8c0' },
    { name: 'Offer', value: 45, fill: '#37c7dd' },
    { name: 'Hired', value: 30, fill: '#41e6fa' },
  ];

  const conversionData = [
    { stage: 'Sourced → Screening', rate: 80 },
    { stage: 'Screening → Interview', rate: 70 },
    { stage: 'Interview → Offer', rate: 53 },
    { stage: 'Offer → Hired', rate: 66 },
  ];

  const kanbanColumns = [
    { 
      id: 'sourced', 
      title: 'Sourced', 
      count: 150,
      candidates: [
        { id: 1, name: 'Alex Rivera', role: 'Senior React Dev', date: '2h ago', score: 92, status: 'Active' },
        { id: 2, name: 'Sarah Chen', role: 'Product Designer', date: '5h ago', score: 88, status: 'Warm' },
      ]
    },
    { 
      id: 'screening', 
      title: 'Screening', 
      count: 120,
      candidates: [
        { id: 3, name: 'Michael Scott', role: 'Sales Manager', date: '1d ago', score: 75, status: 'Engaged' },
      ]
    },
    { 
      id: 'interview', 
      title: 'Interview', 
      count: 85,
      candidates: [
        { id: 4, name: 'Jane Doe', role: 'Backend Engineer', date: '7d ago', score: 95, status: 'Active', alert: true },
        { id: 5, name: 'David Kim', role: 'DevOps Lead', date: '2d ago', score: 82, status: 'Warm' },
      ]
    },
    { 
      id: 'offer', 
      title: 'Offer', 
      count: 45,
      candidates: [
        { id: 6, name: 'Emily Blunt', role: 'HR Director', date: '1d ago', score: 98, status: 'Active' },
      ]
    },
  ];

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-slate-50">
      <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between shrink-0">
        <h1 className="text-xl font-bold text-slate-900">Active Pipeline Management</h1>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 px-4 py-2 bg-[#1a6b87] text-white rounded-lg font-bold text-sm hover:bg-[#155a71] transition-colors">
            <Plus size={18} /> Add Candidate
          </button>
          <div className="flex gap-2">
            <button className="px-4 py-1.5 border border-slate-200 rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-2">
              <Columns size={16} /> Kanban View
            </button>
            <button className="px-4 py-1.5 border border-slate-200 rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-2">
              <Filter size={16} /> All Jobs
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-auto p-6 space-y-6">
        <div className="grid grid-cols-12 gap-6">
          {/* Main Content Area */}
          <div className="col-span-9 space-y-6">
            {/* Top Row Metrics */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-900">Pipeline Volume & Growth</h3>
                  <Users size={20} className="text-blue-500" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Active Candidates</p>
                    <p className="text-2xl font-bold text-slate-900">450</p>
                    <p className="text-[10px] text-emerald-600 font-bold">+12 new this week</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Pipeline Velocity</p>
                    <p className="text-2xl font-bold text-slate-900">+5.2%</p>
                    <p className="text-[10px] text-emerald-600 font-bold">vs last month</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-900">Efficiency & Bottlenecks</h3>
                  <Clock size={20} className="text-orange-500" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Avg. Time-to-Fill</p>
                    <p className="text-2xl font-bold text-slate-900">18 Days</p>
                    <p className="text-[10px] text-emerald-600 font-bold">-2 days improvement</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Bottleneck Stage</p>
                    <p className="text-2xl font-bold text-slate-900 text-orange-600">Interview</p>
                    <p className="text-[10px] text-orange-600 font-bold">Avg. dwell: 4.5 days</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Kanban Board */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 overflow-hidden">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900">Active Pipeline Kanban</h3>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-emerald-500"></div> High Score</span>
                  <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-orange-500"></div> Action Needed</span>
                </div>
              </div>
              
              <div className="flex gap-4 overflow-x-auto pb-4 min-h-[400px]">
                {kanbanColumns.map((column) => (
                  <div key={column.id} className="flex-1 min-w-[250px] bg-slate-50/50 rounded-xl p-3 space-y-3">
                    <div className="flex items-center justify-between px-1">
                      <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">{column.title}</h4>
                      <span className="bg-slate-200 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded-full">{column.count}</span>
                    </div>
                    
                    <div className="space-y-3">
                      {column.candidates.map((candidate) => (
                        <div 
                          key={candidate.id} 
                          onClick={() => onCandidateClick(candidate)}
                          className={`bg-white p-4 rounded-xl border ${candidate.alert ? 'border-orange-200 shadow-orange-50' : 'border-slate-200'} shadow-sm space-y-3 hover:shadow-md transition-shadow cursor-pointer relative overflow-hidden`}
                        >
                          {candidate.alert && <div className="absolute top-0 right-0 w-12 h-12 -mr-6 -mt-6 bg-orange-500 rotate-45 flex items-end justify-center pb-1"><AlertTriangle size={10} className="text-white -rotate-45" /></div>}
                          
                          <div className="flex items-center gap-3">
                            <AiAvatar seed={`candidate-${candidate.name}`} name={candidate.name} className="w-8 h-8" />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-bold text-slate-900 truncate">{candidate.name}</p>
                              <p className="text-[10px] text-slate-500 font-medium truncate">{candidate.role}</p>
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t border-slate-50">
                            <div className="flex items-center gap-1 text-[10px] text-slate-400 font-bold">
                              <Clock size={10} />
                              {candidate.date}
                            </div>
                            <EngagementBadge type={candidate.status} />
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex -space-x-2">
                              {[1, 2].map(i => (
                                <AiAvatar key={i} seed={`team-member-${i}`} name={`Team Member ${i}`} className="w-5 h-5 border-2 border-white" size={40} />
                              ))}
                            </div>
                            <div className={`text-[10px] font-black ${candidate.score > 90 ? 'text-emerald-600' : 'text-slate-500'}`}>
                              SCORE: {candidate.score}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <button className="w-full py-2 border-2 border-dashed border-slate-200 rounded-xl text-slate-400 hover:text-slate-600 hover:border-slate-300 transition-colors flex items-center justify-center gap-2">
                      <Plus size={14} />
                      <span className="text-[10px] font-bold uppercase tracking-wider">Add Candidate</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="font-bold text-slate-900">Pipeline Health (Stage Distribution)</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={pipelineHealthData} layout="vertical" margin={{ left: 60 }}>
                      <XAxis type="number" hide />
                      <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 'bold' }} />
                      <Tooltip />
                      <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={30} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="font-bold text-slate-900">Stage Conversion Rates</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={conversionData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="stage" axisLine={false} tickLine={false} tick={{ fontSize: 9, fontWeight: 'bold' }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10 }} unit="%" />
                      <Tooltip />
                      <Bar dataKey="rate" fill="#1a6b87" radius={[4, 4, 0, 0]} barSize={40} />
                      <Line type="monotone" dataKey="rate" stroke="#10b981" strokeWidth={2} />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar - AI Pipeline Insights */}
          <div className="col-span-3 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6 sticky top-6">
              <div className="flex items-center gap-2">
                <Sparkles size={20} className="text-blue-600" />
                <h3 className="font-bold text-slate-900">AI Pipeline Insights</h3>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-orange-50 border border-orange-100 rounded-xl space-y-2">
                  <div className="flex items-center gap-2 text-orange-700 font-bold text-xs">
                    <AlertTriangle size={14} /> Bottleneck Detection
                  </div>
                  <p className="text-xs text-orange-600 leading-relaxed">
                    AI Alert: Candidate 'Jane Doe' has been in the 'Interview' stage for 7 days, exceeding the average of 3 days. Consider accelerating the process or providing feedback.
                  </p>
                </div>

                <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl space-y-2">
                  <div className="flex items-center gap-2 text-blue-700 font-bold text-xs">
                    <TrendingUp size={14} /> Velocity Recommendation
                  </div>
                  <p className="text-xs text-blue-600 leading-relaxed">
                    AI Recommendation: Based on historical data, candidates sourced from LinkedIn show a 25% higher conversion rate to 'Hired' when moved to the 'Offer' stage within 48 hours of interview completion.
                  </p>
                </div>

                <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl space-y-2">
                  <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs">
                    <Zap size={14} /> Automation Opportunity
                  </div>
                  <p className="text-xs text-emerald-600 leading-relaxed">
                    Trigger an automated follow-up email for candidates in the 'Screening' stage who haven't responded within 2 days, to improve pipeline velocity.
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100">
                <div className="p-4 bg-slate-50 rounded-xl space-y-3">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Pipeline Health Score</h4>
                  <div className="flex items-end gap-2">
                    <span className="text-3xl font-black text-slate-900">84</span>
                    <span className="text-xs font-bold text-emerald-600 mb-1">+4.2%</span>
                  </div>
                  <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full w-[84%]"></div>
                  </div>
                </div>
              </div>

              <button className="w-full py-2.5 border border-slate-200 text-slate-700 rounded-xl font-bold text-sm hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
                <Download size={16} /> Export Pipeline Data
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CandidatesView: React.FC<{ onCandidateClick: (candidate: any) => void }> = ({ onCandidateClick }) => {
  const candidates = [
    { id: 1, name: 'Alex Rivera', role: 'Senior React Dev', location: 'Dubai, UAE', experience: '8 years', score: 92, status: 'Active', stage: 'Sourced', email: 'alex.r@example.com' },
    { id: 2, name: 'Sarah Chen', role: 'Product Designer', location: 'Singapore', experience: '6 years', score: 88, status: 'Warm', stage: 'Sourced', email: 'sarah.c@example.com' },
    { id: 3, name: 'Michael Scott', role: 'Sales Manager', location: 'Scranton, USA', experience: '15 years', score: 75, status: 'Engaged', stage: 'Screening', email: 'michael.s@example.com' },
    { id: 4, name: 'Jane Doe', role: 'Backend Engineer', location: 'London, UK', experience: '10 years', score: 95, status: 'Active', stage: 'Interview', email: 'jane.d@example.com' },
    { id: 5, name: 'David Kim', role: 'DevOps Lead', location: 'Seoul, Korea', experience: '7 years', score: 82, status: 'Warm', stage: 'Interview', email: 'david.k@example.com' },
    { id: 6, name: 'Emily Blunt', role: 'HR Director', location: 'New York, USA', experience: '12 years', score: 98, status: 'Active', stage: 'Offer', email: 'emily.b@example.com' },
    { id: 7, name: 'Maria Khan', role: 'Senior Java Developer', location: 'Dubai, UAE', experience: '8 years', score: 94, status: 'Engaged', stage: 'Screening', email: 'maria.k@example.com' },
  ];

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-slate-50">
      <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold text-slate-900">Candidates</h1>
          <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-full">{candidates.length} Total</span>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg font-bold text-sm hover:bg-emerald-700 transition-colors">
            <UserPlus size={18} /> Add Candidate
          </button>
          <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
            <Download size={20} />
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-auto p-6 space-y-6">
        {/* Filters & Search */}
        <div className="flex flex-wrap items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="relative flex-1 min-w-[300px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by name, role, or skills..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
          <div className="flex items-center gap-2">
            <FilterButton label="Stage" />
            <FilterButton label="Status" />
            <FilterButton label="Location" />
            <FilterButton label="Score" />
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6">
          {/* Candidates List */}
          <div className="col-span-9">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Candidate</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Stage</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Engagement</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">AI Score</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {candidates.map((candidate) => (
                    <tr 
                      key={candidate.id} 
                      onClick={() => onCandidateClick(candidate)}
                      className="hover:bg-slate-50 transition-colors cursor-pointer group"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <AiAvatar seed={`candidate-${candidate.name}`} name={candidate.name} className="w-10 h-10" />
                          <div>
                            <p className="text-sm font-bold text-slate-900">{candidate.name}</p>
                            <p className="text-xs text-slate-500">{candidate.role} • {candidate.location}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2.5 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold rounded-full uppercase tracking-wider">
                          {candidate.stage}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <EngagementBadge type={candidate.status} />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1.5 w-16 bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full ${candidate.score > 90 ? 'bg-emerald-500' : 'bg-blue-500'}`}
                              style={{ width: `${candidate.score}%` }}
                            ></div>
                          </div>
                          <span className={`text-xs font-bold ${candidate.score > 90 ? 'text-emerald-600' : 'text-slate-600'}`}>
                            {candidate.score}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                          <MoreHorizontal size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* AI Insights Sidebar */}
          <div className="col-span-3 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-blue-50 rounded-lg">
                  <Cpu size={20} className="text-blue-600" />
                </div>
                <h2 className="text-lg font-bold text-slate-900">Talent Insights</h2>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl space-y-2">
                  <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs">
                    <TrendingUp size={14} /> High Growth Potential
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    3 candidates in your pipeline have recently updated their skills with "Cloud Architecture" certifications.
                  </p>
                </div>

                <div className="p-4 bg-orange-50 border border-orange-100 rounded-xl space-y-2">
                  <div className="flex items-center gap-2 text-orange-700 font-bold text-xs">
                    <AlertTriangle size={14} /> At Risk
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Jane Doe has been in the "Interview" stage for 7 days without a follow-up. AI suggests immediate outreach.
                  </p>
                </div>

                <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl space-y-2">
                  <div className="flex items-center gap-2 text-blue-700 font-bold text-xs">
                    <Sparkles size={14} /> Top Match
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Emily Blunt matches 98% of the requirements for the "HR Director" role based on semantic analysis.
                  </p>
                </div>
              </div>

              <button className="w-full py-2.5 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-colors flex items-center justify-center gap-2">
                <Brain size={16} /> Generate Talent Report
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CandidateProfileView: React.FC<{ candidate: any, onBack: () => void }> = ({ candidate, onBack }) => {
  const mockCandidate = {
    name: candidate?.name || 'John Smith',
    role: candidate?.role || 'Senior Software Engineer',
    location: candidate?.location || 'Abu Dhabi, UAE',
    experience: candidate?.experience || '12 Years Experience',
    currentCompany: candidate?.currentCompany || 'TechFlow Inc.',
    skills: 'Java, Python, Microservices',
    engagementScore: 42,
    engagementStatus: 'Engaged',
    recommendedJobs: [
      { role: 'Backend Engineer', location: 'Abu Dhabi', score: 87 },
      { role: 'Software Architect', location: 'Dubai', score: 87 }
    ],
    recruiterActions: [
      { text: 'Invite to screening interview', icon: UserPlus },
      { text: 'Add to backend engineering campaign', icon: Megaphone }
    ],
    timeline: [
      { time: 'Today', event: 'Opened campaign email', icon: Mail },
      { time: 'Yesterday', event: 'Clicked job description', icon: MousePointer2 },
      { time: '2 Days Ago', event: 'Visited career site', icon: Globe },
      { time: '5 Days Ago', event: 'Added to talent pool', icon: Users }
    ],
    journey: [
      { label: 'LinkedIn Campaign', icon: Linkedin },
      { label: 'Email Opened', icon: Mail },
      { label: 'Career Page Visit', icon: Globe },
      { label: 'Application Started', icon: FileText }
    ]
  };

  const gaugeData = [
    { name: 'Cold', value: 25, fill: '#e15b56' },
    { name: 'Warm', value: 25, fill: '#f2b851' },
    { name: 'Engaged', value: 25, fill: '#227093' },
    { name: 'Active', value: 25, fill: '#6ab04c' }
  ];

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#f8fafc]">
      {/* Top Header */}
      <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold text-slate-900">{mockCandidate.name} — {mockCandidate.role}</h1>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Global Search" 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
          <div className="flex items-center gap-4">
            <div className="relative cursor-pointer text-slate-600 hover:text-slate-900">
              <Bell size={22} />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white">1</span>
            </div>
            <div className="flex items-center gap-2 cursor-pointer">
              <AiAvatar seed="top-bar-user" name="Sarah Jenkins" className="w-8 h-8" />
              <ChevronDown size={14} className="text-slate-400" />
            </div>
          </div>
        </div>
      </header>

      {/* Action Bar */}
      <div className="bg-white border-b border-slate-200 px-8 py-3 flex justify-end gap-3 shrink-0">
        <button className="px-4 py-2 border border-slate-200 text-slate-700 rounded-lg font-bold text-sm hover:bg-slate-50 transition-colors flex items-center gap-2">
          <Plus size={18} className="text-slate-500" /> Add to Campaign
        </button>
        <button className="px-4 py-2 border border-slate-200 text-slate-700 rounded-lg font-bold text-sm hover:bg-slate-50 transition-colors flex items-center gap-2">
          <ArrowRight size={18} className="text-slate-500" /> Move to Pipeline Stage
        </button>
        <button className="px-4 py-2 bg-[#134e4a] text-white rounded-lg font-bold text-sm hover:bg-[#0f3f3c] transition-colors flex items-center gap-2">
          <Phone size={18} /> Contact Candidate
        </button>
      </div>

      <div className="flex-1 overflow-auto p-8 space-y-8">
        <div className="grid grid-cols-12 gap-8">
          {/* Candidate Overview */}
          <div className="col-span-3 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            <div className="p-8 bg-[#e0f2f1] flex flex-col items-center relative">
              <h3 className="w-full text-left font-bold text-slate-800 mb-6">Candidate Overview</h3>
              <div className="w-28 h-28 rounded-full bg-slate-200 border-4 border-white shadow-md overflow-hidden mb-2">
                <AiAvatar seed={`candidate-profile-${mockCandidate.name}`} name={mockCandidate.name} className="w-full h-full" size={256} rounded={false} />
              </div>
            </div>
            <div className="p-8 space-y-5 flex-1">
              {[
                { label: 'Name', value: mockCandidate.name },
                { label: 'Current Role', value: mockCandidate.role },
                { label: 'Location', value: mockCandidate.location },
                { label: 'Experience', value: mockCandidate.experience },
                { label: 'Skills', value: mockCandidate.skills },
                { label: 'Current Company', value: '••••••••' },
              ].map((item, idx) => (
                <div key={idx} className="flex justify-between items-start py-2 border-b border-slate-100 last:border-0">
                  <span className="text-sm text-slate-500 font-medium">{item.label}</span>
                  <span className="text-sm text-slate-900 font-bold text-right max-w-[160px]">{item.value}</span>
                </div>
              ))}
            </div>
            <div className="p-8 pt-0 flex gap-3">
              <button className="flex-1 py-2.5 border border-slate-200 text-slate-700 rounded-xl font-bold text-sm hover:bg-slate-50 transition-colors">
                Send Message
              </button>
              <button className="flex-1 py-2.5 bg-[#134e4a] text-white rounded-xl font-bold text-sm hover:bg-[#0f3f3c] transition-colors">
                Add to Talent Pool
              </button>
            </div>
          </div>

          {/* Engagement Intelligence Panel */}
          <div className="col-span-6 bg-white rounded-2xl border border-slate-200 shadow-sm p-8 space-y-10">
            <h3 className="font-bold text-slate-900 text-lg">Engagement Intelligence Panel</h3>
            
            <div className="grid grid-cols-2 gap-10">
              {/* Gauge */}
              <div className="space-y-6">
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-slate-800">Engagement Score</h4>
                  <Info size={14} className="text-slate-400" />
                </div>
                <div className="relative w-full h-44">
                  <ResponsiveContainer width="100%" height="100%">
                    <RePieChart>
                      <Pie
                        data={gaugeData}
                        cx="50%"
                        cy="100%"
                        innerRadius={70}
                        outerRadius={100}
                        startAngle={180}
                        endAngle={0}
                        paddingAngle={2}
                        dataKey="value"
                      >
                        {gaugeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Pie>
                    </RePieChart>
                  </ResponsiveContainer>
                  <div className="absolute bottom-0 left-0 right-0 flex flex-col items-center">
                    <span className="text-5xl font-black text-slate-900">{mockCandidate.engagementScore}</span>
                    <span className="text-sm font-bold text-slate-500">({mockCandidate.engagementStatus})</span>
                  </div>
                  
                  {/* Labels around gauge */}
                  <div className="absolute bottom-2 left-0 text-[10px] font-bold text-slate-400 uppercase -rotate-45 origin-bottom-left">Cold</div>
                  <div className="absolute top-12 left-10 text-[10px] font-bold text-slate-400 uppercase -rotate-25">Warm</div>
                  <div className="absolute top-12 right-10 text-[10px] font-bold text-slate-400 uppercase rotate-25">Engaged</div>
                  <div className="absolute bottom-2 right-0 text-[10px] font-bold text-slate-400 uppercase rotate-45 origin-bottom-right">Active</div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-x-6 gap-y-8">
                {[
                  { label: 'Emails Opened', value: 12, color: '#227093', data: [4, 6, 5, 8, 7, 9, 8], type: 'area', marker: { type: 'dot', color: '#6ab04c', index: 6 } },
                  { label: 'Links Clicked', value: 8, color: '#227093', data: [2, 4, 3, 7, 5, 8, 6], type: 'area' },
                  { label: 'Replies Sent', value: 3, color: '#227093', data: [1, 2, 1, 3, 2, 4, 3], type: 'area', marker: { type: 'bar', color: '#e15b56', index: 4 } },
                  { label: 'Career Page Visits', value: 24, color: '#6ab04c', data: [5, 8, 6, 10, 8, 12, 10], type: 'bar' },
                ].map((stat, idx) => (
                  <div key={idx} className="space-y-3">
                    <p className="text-xs font-bold text-slate-700">{stat.label}</p>
                    <div className="h-12 relative">
                      <ResponsiveContainer width="100%" height="100%">
                        {stat.type === 'area' ? (
                          <AreaChart data={stat.data.map((v, i) => ({ v, i }))}>
                            <defs>
                              <linearGradient id={`gradient-${idx}`} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={stat.color} stopOpacity={0.3}/>
                                <stop offset="95%" stopColor={stat.color} stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <Area type="monotone" dataKey="v" stroke={stat.color} fillOpacity={1} fill={`url(#gradient-${idx})`} strokeWidth={2} isAnimationActive={false} />
                            {stat.marker?.type === 'dot' && (
                              <circle cx="90%" cy="20%" r="4" fill={stat.marker.color} />
                            )}
                          </AreaChart>
                        ) : (
                          <BarChart data={stat.data.map(v => ({ v }))}>
                            <Bar dataKey="v" fill={stat.color} radius={[2, 2, 0, 0]} />
                          </BarChart>
                        )}
                      </ResponsiveContainer>
                      {stat.marker?.type === 'bar' && (
                        <div className="absolute left-[60%] bottom-0 w-1.5 h-6 bg-[#e15b56] rounded-t-sm opacity-80"></div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Activity Timeline */}
            <div className="space-y-6">
              <h4 className="font-bold text-slate-800">Activity Timeline</h4>
              <div className="grid grid-cols-2 gap-8 relative">
                {/* Vertical line connector */}
                <div className="absolute left-[20px] top-10 bottom-10 w-0.5 bg-slate-200"></div>
                <div className="absolute left-[calc(50%+20px)] top-10 bottom-10 w-0.5 bg-slate-200"></div>
                
                {mockCandidate.timeline.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 relative z-10">
                    <div className="w-10 h-10 rounded-full bg-[#227093] flex items-center justify-center text-white shadow-sm">
                      <item.icon size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">{item.time}</p>
                      <p className="text-xs text-slate-500">{item.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pipeline Stage */}
            <div className="space-y-6 pt-6 border-t border-slate-100">
              <h4 className="font-bold text-slate-800">Pipeline Stage Visualization</h4>
              <p className="text-xs text-slate-400">Drag recruiters can drag/move the candidate to flow.</p>
              <div className="flex items-center gap-2">
                {['Lead', 'Engaged', 'Screening', 'Interview', 'Offer'].map((stage, idx) => (
                  <React.Fragment key={stage}>
                    <div className={`px-5 py-2 rounded-lg text-xs font-bold border transition-all relative ${
                      stage === 'Engaged' 
                        ? 'bg-[#227093] text-white border-[#227093] shadow-md' 
                        : 'bg-[#f1f5f9] text-slate-500 border-slate-200 hover:border-slate-300'
                    }`}>
                      {stage}
                      {stage === 'Engaged' && (
                        <div className="absolute -bottom-4 -right-2 text-slate-900">
                          <MousePointer2 size={16} fill="white" />
                        </div>
                      )}
                    </div>
                    {idx < 4 && <ArrowRight size={18} className="text-slate-400 stroke-[3px]" />}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* AI Insights & Recommendations Panel */}
          <div className="col-span-3 bg-white rounded-2xl border border-slate-200 shadow-sm p-8 space-y-10">
            <h3 className="font-bold text-slate-900 text-lg">AI Insights & Recommendations Panel</h3>
            
            <div className="space-y-6">
              <h4 className="font-bold text-slate-800">Recommended Jobs</h4>
              <div className="space-y-4">
                {mockCandidate.recommendedJobs.map((job, idx) => (
                  <div key={idx} className="p-5 bg-white border border-slate-100 rounded-2xl shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                        {idx === 0 ? <Briefcase size={24} /> : <Users size={24} />}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900 leading-tight">{job.role} — {job.location}</p>
                        <p className="text-xs text-slate-500 font-medium mt-1">Match Score {job.score}%</p>
                      </div>
                    </div>
                    <div className="relative w-14 h-14">
                      <svg className="w-full h-full" viewBox="0 0 36 36">
                        <path className="text-slate-100" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                        <path className="text-blue-600" strokeWidth="3" strokeDasharray={`${job.score}, 100`} strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center text-xs font-black text-slate-900">{job.score}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="font-bold text-slate-800">Suggested Recruiter Actions</h4>
              <div className="space-y-4">
                {mockCandidate.recruiterActions.map((action, idx) => (
                  <button key={idx} className="w-full p-5 bg-white border border-slate-100 rounded-2xl shadow-sm flex items-center justify-between hover:bg-slate-50 transition-all group">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-cyan-50 flex items-center justify-center text-[#227093]">
                        <action.icon size={24} />
                      </div>
                      <span className="text-sm font-bold text-slate-700">{action.text}</span>
                    </div>
                    <ChevronRight size={20} className="text-slate-300 group-hover:text-slate-500 transition-colors" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Candidate Journey Visualization */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-10 space-y-10">
          <h3 className="font-bold text-slate-900 text-lg">Candidate Journey Visualization</h3>
          <div className="relative pt-10 pb-6">
            <div className="flex justify-between items-center relative z-10">
              {mockCandidate.journey.map((step, idx) => (
                <React.Fragment key={idx}>
                  <div className="flex flex-col items-center gap-6">
                    <div className="w-16 h-16 rounded-full bg-[#e0f2f1] flex items-center justify-center text-[#227093] group hover:bg-[#b2dfdb] transition-all cursor-pointer">
                      <step.icon size={32} />
                    </div>
                    <span className="text-sm font-bold text-slate-700">{step.label}</span>
                  </div>
                  {idx < mockCandidate.journey.length - 1 && (
                    <div className="flex-1 h-0.5 bg-[#227093] mx-4 relative">
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-l-[10px] border-l-[#227093]"></div>
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const AnalyticsView = () => {
  const funnelData = [
    { name: 'Candidates Contacted', value: 1000, fill: '#1a6b87' },
    { name: 'Email Opened', value: 800, fill: '#2389a3' },
    { name: 'Link Clicked', value: 600, fill: '#2da8c0' },
    { name: 'Application Started', value: 400, fill: '#37c7dd' },
    { name: 'Application Submitted', value: 200, fill: '#41e6fa' },
  ];

  const trendData = [
    { name: 'Mon', opens: 400, clicks: 240, replies: 100, visits: 500 },
    { name: 'Tue', opens: 300, clicks: 139, replies: 80, visits: 400 },
    { name: 'Wed', opens: 200, clicks: 980, replies: 200, visits: 600 },
    { name: 'Thu', opens: 278, clicks: 390, replies: 150, visits: 300 },
    { name: 'Fri', opens: 189, clicks: 480, replies: 120, visits: 450 },
    { name: 'Sat', opens: 239, clicks: 380, replies: 90, visits: 200 },
    { name: 'Sun', opens: 349, clicks: 430, replies: 110, visits: 350 },
  ];

  const sourceData = [
    { name: 'LinkedIn', value: 45 },
    { name: 'Referral', value: 25 },
    { name: 'Career Site', value: 20 },
    { name: 'Campaign Email', value: 10 },
  ];

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-slate-50">
      <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between shrink-0">
        <h1 className="text-xl font-bold text-slate-900">Recruitment Analytics</h1>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-600">
            <Calendar size={16} />
            <span>Oct 1, 2023 - Oct 31, 2023</span>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-1.5 border border-slate-200 rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-2">
              <Filter size={16} /> Campaign
            </button>
            <button className="px-4 py-1.5 border border-slate-200 rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-2">
              <Filter size={16} /> Talent Pool
            </button>
            <button className="px-4 py-1.5 border border-slate-200 rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-2">
              <Filter size={16} /> Job Role
            </button>
            <button className="px-4 py-1.5 border border-slate-200 rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-2">
              <Filter size={16} /> Location
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-auto p-6 space-y-6">
        <div className="grid grid-cols-12 gap-6">
          {/* Main Content Area */}
          <div className="col-span-9 space-y-6">
            {/* Top Row Metrics */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-900">Campaign Performance Metrics</h3>
                  <TrendingUp size={20} className="text-emerald-500" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Emails Sent</p>
                    <p className="text-2xl font-bold text-slate-900">1,245</p>
                    <p className="text-[10px] text-emerald-600 font-bold">+12% from last month</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Open Rate</p>
                    <p className="text-2xl font-bold text-slate-900">68%</p>
                    <p className="text-[10px] text-emerald-600 font-bold">+5% from last month</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-900">Candidate Engagement Trends</h3>
                  <TrendingUp size={20} className="text-blue-500" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Click Rate</p>
                    <p className="text-2xl font-bold text-slate-900">42%</p>
                    <p className="text-[10px] text-emerald-600 font-bold">+8% from last month</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Responses</p>
                    <p className="text-2xl font-bold text-slate-900">156</p>
                    <p className="text-[10px] text-emerald-600 font-bold">+15% from last month</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Funnel and Trends Row */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="font-bold text-slate-900">Recruitment Funnel</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={funnelData} layout="vertical" margin={{ left: 100 }}>
                      <XAxis type="number" hide />
                      <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 'bold' }} />
                      <Tooltip />
                      <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={30} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="font-bold text-slate-900">Engagement Trends Over Time</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={trendData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                      <Tooltip />
                      <Legend iconType="circle" wrapperStyle={{ fontSize: 10, fontWeight: 'bold' }} />
                      <Line type="monotone" dataKey="opens" stroke="#1a6b87" strokeWidth={2} dot={false} />
                      <Line type="monotone" dataKey="clicks" stroke="#2da8c0" strokeWidth={2} dot={false} />
                      <Line type="monotone" dataKey="replies" stroke="#10b981" strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Bottom Row */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="font-bold text-slate-900">Candidate Source Attribution</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={sourceData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                      <Tooltip />
                      <Bar dataKey="value" fill="#1a6b87" radius={[4, 4, 0, 0]} barSize={40} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="font-bold text-slate-900">Candidate Behavior Insights</h3>
                <div className="space-y-4">
                  {[
                    { label: 'Most clicked campaign', value: 'Backend Engineering UAE', icon: MousePointer2, color: 'text-blue-600', bg: 'bg-blue-50' },
                    { label: 'Highest engagement location', value: 'Abu Dhabi, UAE', icon: MapPin, color: 'text-teal-600', bg: 'bg-teal-50' },
                    { label: 'Best performing outreach channel', value: 'WhatsApp (72% response)', icon: MessageSquare, color: 'text-green-600', bg: 'bg-green-50' },
                  ].map((insight, idx) => (
                    <div key={idx} className="flex items-center gap-4 p-3 border border-slate-100 rounded-xl">
                      <div className={`w-10 h-10 ${insight.bg} rounded-lg flex items-center justify-center ${insight.color}`}>
                        <insight.icon size={20} />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-500 uppercase">{insight.label}</p>
                        <p className="text-sm font-bold text-slate-900">{insight.value}</p>
                      </div>
                    </div>
                  ))}
                  <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl flex items-start gap-3">
                    <Brain size={18} className="text-blue-600 mt-0.5" />
                    <p className="text-xs text-blue-800 font-medium leading-relaxed">
                      AI Insight: Candidates from LinkedIn are 2.4x more likely to respond to WhatsApp outreach than Email.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar - AI Insights */}
          <div className="col-span-3 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6 sticky top-6">
              <div className="flex items-center gap-2">
                <Cpu size={20} className="text-blue-600" />
                <h3 className="font-bold text-slate-900">AI Recruitment Insights</h3>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl space-y-2">
                  <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs">
                    <TrendingUp size={14} /> Campaign performance is 15% above average
                  </div>
                  <p className="text-xs text-emerald-600 leading-relaxed">
                    Your "Backend Engineering" campaign is seeing exceptionally high engagement from the UAE region.
                  </p>
                </div>

                <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl space-y-2">
                  <div className="flex items-center gap-2 text-blue-700 font-bold text-xs">
                    <ArrowRight size={14} /> Recommended action
                  </div>
                  <p className="text-xs text-blue-600 leading-relaxed">
                    Increase outreach frequency for candidates who clicked the job link but haven't applied yet.
                  </p>
                </div>

                <div className="p-4 bg-orange-50 border border-orange-100 rounded-xl space-y-2">
                  <div className="flex items-center gap-2 text-orange-700 font-bold text-xs">
                    <Clock size={14} /> Suggested outreach timing
                  </div>
                  <p className="text-xs text-orange-600 leading-relaxed">
                    Tuesday between 9:00 AM and 11:00 AM is the peak engagement time for your current talent pool.
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100">
                <button className="w-full py-2.5 bg-[#1a6b87] text-white rounded-xl font-bold text-sm hover:bg-[#155a71] transition-colors">
                  Generate Detailed Report
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const AdminSettingsView = () => {
  const integrations = [
    { name: 'ATS Integration (SAP / Workday)', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/59/SAP_2011_logo.svg', status: 'Connected', sync: 'Today at 12:00 PM' },
    { name: 'SniperAI Skill Matching Engine', logo: 'https://www.svgrepo.com/show/443424/target.svg', status: 'Connected', sync: 'Today at 12:00 PM' },
    { name: 'Video Screening Platform', logo: 'https://www.gstatic.com/images/branding/product/1x/analytics_64dp.png', status: 'Connected', sync: 'Today at 11:33 PM' },
    { name: 'Advertising Platforms', logo: 'https://www.gstatic.com/images/branding/product/1x/ads_64dp.png', status: 'Connected', sync: 'Today at 11:37 PM' },
  ];

  const channels = [
    { name: 'Email Service Provider', icon: Mail, status: 'Active' },
    { name: 'WhatsApp Messaging API', icon: MessageCircle, status: 'Active' },
    { name: 'AI Chatbot (JeevesAI)', icon: Cpu, status: 'Active' },
  ];

  const users = [
    { name: 'User Name', role: 'Role', dept: 'Department', access: 'Access Level' },
    { name: 'Sarah Jenkins', role: 'Recruiter', dept: 'Talent Acquisition', access: 'Admin' },
    { name: 'David Chen', role: 'Hiring Manager', dept: 'Engineering', access: 'Editor' },
    { name: 'Elena Rodriguez', role: 'Administrator', dept: 'Operations', access: 'Admin' },
    { name: 'Marcus Thorne', role: 'Administrator', dept: 'IT Security', access: 'Admin' },
  ];

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#f8fafc]">
      {/* Header */}
      <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between shrink-0">
        <div className="flex flex-col">
          <h1 className="text-2xl font-bold text-slate-800">System Administration</h1>
          <span className="text-sm font-bold text-slate-400">Screen 12</span>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="relative w-[450px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Search settings" 
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            />
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative p-2 hover:bg-slate-100 rounded-full cursor-pointer transition-colors">
              <Bell size={24} className="text-slate-600" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </div>
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="w-10 h-10 rounded-full border-2 border-slate-200 overflow-hidden bg-slate-100 flex items-center justify-center">
                <AiAvatar seed="admin-user" name="Administrator" className="w-full h-full" size={80} />
              </div>
              <div className="flex items-center gap-1">
                <span className="text-sm font-bold text-slate-700">Admin</span>
                <ChevronDown size={14} className="text-slate-400" />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Grid */}
      <div className="flex-1 overflow-auto p-8">
        <div className="grid grid-cols-3 gap-8 max-w-[1600px] mx-auto">
          
          {/* Platform Integrations */}
          <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm p-8 space-y-6 relative group">
            <Settings className="absolute top-8 right-8 text-slate-300 group-hover:text-slate-500 transition-colors" size={20} />
            <div className="flex items-center gap-3">
              <div className="p-2 bg-slate-50 rounded-xl">
                <Settings size={20} className="text-slate-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-800">Platform Integrations</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {integrations.map((item, idx) => (
                <div key={idx} className="p-4 border border-slate-100 rounded-2xl space-y-4">
                  <div className="flex items-start gap-3">
                    <img src={item.logo} alt={item.name} className="w-10 h-10 object-contain" />
                    <div className="flex-1">
                      <p className="text-[11px] font-bold text-slate-800 leading-tight">{item.name}</p>
                      <div className="flex items-center gap-1.5 mt-1">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-[10px] text-slate-400 font-bold">Connection status</span>
                      </div>
                      <p className="text-[9px] text-slate-400 font-medium mt-0.5">Last sync {item.sync}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 py-1.5 border border-slate-200 rounded-lg text-[10px] font-bold text-slate-700 hover:bg-slate-50">Connect</button>
                    <button className="flex-1 py-1.5 bg-[#0d9488] text-white rounded-lg text-[10px] font-bold hover:bg-teal-700">Connect</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Communication Channels */}
          <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm p-8 space-y-6 relative group">
            <Settings className="absolute top-8 right-8 text-slate-300 group-hover:text-slate-500 transition-colors" size={20} />
            <div className="flex items-center gap-3">
              <div className="p-2 bg-slate-50 rounded-xl">
                <MessageSquare size={20} className="text-slate-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-800">Communication Channels</h3>
            </div>

            <div className="space-y-4">
              {channels.map((channel, idx) => (
                <div key={idx} className="p-5 border border-slate-100 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                      <channel.icon size={24} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">{channel.name}</p>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] text-slate-400 font-bold">Status</span>
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button className="px-5 py-2.5 bg-[#0d9488] text-white rounded-xl text-xs font-bold hover:bg-teal-700">Configure Channel</button>
                    <button className="px-5 py-2.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50">Test Connection</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Decision Engine Configuration */}
          <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm p-8 space-y-6 relative group">
            <Settings className="absolute top-8 right-8 text-slate-300 group-hover:text-slate-500 transition-colors" size={20} />
            <div className="flex items-center gap-3">
              <div className="p-2 bg-slate-50 rounded-xl">
                <Cpu size={20} className="text-slate-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-800">AI Decision Engine Configuration</h3>
            </div>

            <div className="space-y-4">
              {[
                { title: 'Engagement Score Threshold Rules', text: 'Move candidate to Engaged stage when score > 40' },
                { title: 'AI Campaign Optimization Rules', text: 'Send follow-up email if candidate opens but does not reply' }
              ].map((rule, idx) => (
                <div key={idx} className="p-6 border border-slate-100 rounded-2xl space-y-4 relative">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-slate-800 text-sm">{rule.title}</h4>
                    <button className="text-slate-400 hover:text-slate-600"><Copy size={16} /></button>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">{rule.text}</p>
                  <div className="flex justify-end">
                    <button className="px-4 py-2 border border-slate-200 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-50">Edit Rule</button>
                  </div>
                </div>
              ))}
              <div className="flex gap-4 pt-2">
                <button className="flex-1 py-3 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 flex items-center justify-center gap-2">
                  <Edit size={16} /> Edit Rule
                </button>
                <button className="flex-1 py-3 bg-[#0d9488] text-white rounded-xl text-sm font-bold hover:bg-teal-700">Create New Rule</button>
              </div>
            </div>
          </div>

          {/* Campaign Templates */}
          <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm p-10 space-y-10 relative group col-span-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-50 rounded-2xl">
                  <Megaphone size={28} className="text-blue-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-800">Campaign Templates</h3>
                  <p className="text-sm font-medium text-slate-400">Select and customize AI-powered outreach templates</p>
                </div>
              </div>
              <div className="flex gap-4">
                 <button className="px-6 py-3 border-2 border-slate-200 rounded-2xl text-sm font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-2 transition-all">
                   <Edit size={18} /> Edit Template
                 </button>
                 <button className="px-6 py-3 bg-[#088395] text-white rounded-2xl text-sm font-bold hover:bg-[#077282] flex items-center gap-2 shadow-lg shadow-teal-900/10 transition-all">
                   <Plus size={18} /> Create New Template
                 </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-10">
              {[
                { title: 'Software Engineer Outreach', color: 'bg-blue-600', seed: 'campaign-dev', stats: '82% Open Rate' },
                { title: 'Talent Pool Nurture Campaign', color: 'bg-teal-600', seed: 'campaign-circles', stats: '64% Click Rate' },
                { title: 'Event Recruitment Campaign', color: 'bg-slate-800', seed: 'campaign-group', stats: '45% Response Rate' }
              ].map((temp, idx) => (
                <div key={idx} className="group/card cursor-pointer">
                  <div className="bg-white rounded-[40px] border border-slate-200 shadow-sm overflow-hidden flex flex-col h-[480px] hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                    {/* Header Image */}
                    <div className="h-[220px] relative overflow-hidden">
                      <AiAvatar seed={temp.seed} name={temp.title} className="w-full h-full" rounded={false} aspectRatio="4:3" size={400} />
                      <div className={`absolute inset-0 ${temp.color} opacity-20 mix-blend-multiply`}></div>
                      <div className="absolute top-6 left-6 px-4 py-1.5 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-black text-slate-900 uppercase tracking-widest shadow-sm">
                        {temp.stats}
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="p-8 flex-1 flex flex-col gap-6">
                      <div className="space-y-2">
                        <h4 className="text-2xl font-black text-slate-900 leading-tight">{temp.title}</h4>
                        <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">AI-Optimized Sequence</p>
                      </div>
                      
                      <p className="text-sm text-slate-500 leading-relaxed">
                        High-converting outreach sequence designed for senior technical roles with automated multi-channel follow-ups.
                      </p>

                      <div className="flex items-center gap-2 mt-auto">
                        <div className="flex -space-x-2">
                          {[1, 2, 3].map(i => (
                            <AiAvatar key={i} seed={`similar-candidate-${i+idx}`} name={`Candidate ${i+idx}`} className="w-8 h-8 border-2 border-white" />
                          ))}
                        </div>
                        <span className="text-[10px] font-bold text-slate-400">Used by 24 recruiters</span>
                      </div>

                      <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-50">
                        <button className="py-3 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors">Preview</button>
                        <button className="py-3 bg-[#1a6b87] text-white rounded-xl text-xs font-bold hover:bg-[#155a71] transition-colors">Use Template</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* User Access & Permissions */}
          <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm p-8 space-y-6 relative group col-span-3">
            <Settings className="absolute top-8 right-8 text-slate-300 group-hover:text-slate-500 transition-colors" size={20} />
            <div className="flex items-center gap-3">
              <div className="p-2 bg-slate-50 rounded-xl">
                <Users size={20} className="text-slate-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-800">User Access & Permissions</h3>
            </div>

            <div className="overflow-hidden border border-slate-100 rounded-2xl">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-4 font-bold text-slate-800">User</th>
                    <th className="px-6 py-4 font-bold text-slate-800">Role</th>
                    <th className="px-6 py-4 font-bold text-slate-800">Department</th>
                    <th className="px-6 py-4 font-bold text-slate-800">Access Level</th>
                    <th className="px-6 py-4 font-bold text-slate-800">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {users.slice(1).map((user, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <AiAvatar seed={`user-access-${user.name}`} name={user.name} className="w-8 h-8" />
                          <span className="text-slate-900 font-bold">{user.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-600 font-medium">{user.role}</td>
                      <td className="px-6 py-4 text-slate-600 font-medium">{user.dept}</td>
                      <td className="px-6 py-4 text-slate-600 font-medium">{user.access}</td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-bold rounded-full">Active</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex justify-between items-center">
              <button className="px-6 py-3 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 flex items-center justify-center gap-2">
                <Plus size={18} /> Add User
              </button>
              <button className="px-6 py-3 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 flex items-center justify-center gap-2">
                <Edit size={18} /> Edit Permissions
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const EngagementHubView = () => {
  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-slate-50">
      <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between shrink-0">
        <h1 className="text-xl font-bold text-slate-900">Candidate Engagement Hub</h1>
        <div className="flex items-center gap-4">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Global Search..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none"
            />
          </div>
          <div className="flex items-center gap-3 ml-2">
            <Bell size={20} className="text-slate-600" />
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-slate-700">Recruiter</span>
              <AiAvatar seed="recruiter-user" name="Sarah Jenkins" className="w-8 h-8" />
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Chat List */}
        <div className="w-80 bg-white border-r border-slate-200 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-slate-100 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-slate-900">Channel:</span>
              <div className="flex gap-1">
                <button className="flex items-center gap-1 px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold">
                  <Mail size={14} /> Email
                </button>
                <button className="flex items-center gap-1 px-3 py-1 bg-green-50 text-green-600 rounded-lg text-xs font-bold">
                  <MessageCircle size={14} /> WhatsApp
                </button>
                <button className="flex items-center gap-1 px-3 py-1 bg-purple-50 text-purple-600 rounded-lg text-xs font-bold">
                  <Bot size={14} /> Chatbot
                </button>
              </div>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Search..." 
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none"
              />
              <Filter className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {[
              { name: 'John Smith', msg: 'Thanks for sharing...', channel: 'email', active: false },
              { name: 'Maria Khan', msg: 'Can you tell me more...', channel: 'whatsapp', active: true },
              { name: 'John Smith', msg: 'Thanks for sharing...', channel: 'email', active: false },
              { name: 'Jostoh Smith', msg: 'Can you tell me more...', channel: 'chatbot', active: false },
              { name: 'Maria Khan', msg: 'Thanks for sharing...', channel: 'whatsapp', active: false },
              { name: 'John Smith', msg: 'Can you tell me more...', channel: 'email', active: false },
              { name: 'Maria Khan', msg: 'Can you tell me more...', channel: 'whatsapp', active: false },
            ].map((chat, idx) => (
              <div key={idx} className={`p-4 border-b border-slate-50 flex items-center gap-3 cursor-pointer hover:bg-slate-50 ${chat.active ? 'bg-teal-50 border-l-4 border-teal-500' : ''}`}>
                <AiAvatar seed={`chat-user-${chat.name}`} name={chat.name} className="w-10 h-10" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-slate-900 truncate">{chat.name}</h4>
                    {chat.channel === 'email' && <Mail size={12} className="text-blue-500" />}
                    {chat.channel === 'whatsapp' && <MessageCircle size={12} className="text-green-500" />}
                    {chat.channel === 'chatbot' && <Bot size={12} className="text-purple-500" />}
                  </div>
                  <p className="text-xs text-slate-500 truncate">{chat.msg}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Center - Chat Interface */}
        <div className="flex-1 flex flex-col bg-white overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white">
                <MessageCircle size={18} />
              </div>
              <h3 className="font-bold text-slate-900">WhatsApp conversation with Maria Khan</h3>
            </div>
            <div className="flex items-center gap-4">
              <Info size={18} className="text-slate-400" />
              <MoreHorizontal size={18} className="text-slate-400" />
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-[#1a6b87] text-white rounded-lg text-sm font-bold flex items-center gap-2">
                  <Plus size={16} /> Start Conversation
                </button>
                <button className="px-4 py-2 bg-[#1a8787] text-white rounded-lg text-sm font-bold flex items-center gap-2">
                  <Plus size={16} /> Create Campaign Message
                </button>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/30">
            <div className="flex justify-end">
              <div className="max-w-[70%] bg-[#0d6b7a] text-white p-4 rounded-2xl rounded-tr-none shadow-sm">
                <p className="text-sm leading-relaxed">Hi, Thank you for your interest. Would you like to schedule a quick screening call? I have your common someone on and and re next creening.</p>
                <div className="flex items-center justify-end gap-1 mt-1">
                  <span className="text-[10px] opacity-70">13:37 PM</span>
                  <CheckCheck size={12} className="opacity-70" />
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <AiAvatar seed="maria-khan" name="Maria Khan" className="w-8 h-8 shrink-0" />
              <div className="max-w-[70%] bg-blue-50 text-slate-800 p-4 rounded-2xl rounded-tl-none shadow-sm">
                <p className="text-sm leading-relaxed">Thank you for your interest. Would you like to schedule a quick screening call?</p>
                <span className="text-[10px] text-slate-400 mt-1 block">10:39 AM</span>
              </div>
            </div>

            <div className="flex justify-end">
              <div className="max-w-[70%] bg-[#0d6b7a] text-white p-4 rounded-2xl rounded-tr-none shadow-sm">
                <p className="text-sm leading-relaxed">Hi, What you know. Thank you your accession! hold you you've being?</p>
                <div className="flex items-center justify-end gap-1 mt-1">
                  <span className="text-[10px] opacity-70">12:59 PM</span>
                  <CheckCheck size={12} className="opacity-70" />
                </div>
              </div>
            </div>

            {/* AI Assistant Box */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Brain size={18} className="text-blue-600" />
                  <h4 className="text-sm font-bold text-slate-900">AI Recruiting Assistant (JeevesAI)</h4>
                </div>
                <MoreHorizontal size={16} className="text-slate-400" />
              </div>
              <p className="text-xs text-slate-500">Suggested replies based on the candidate in candidate's last message.</p>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 italic text-sm text-slate-700">
                "Thank you for your interest. Would you like to schedule a quick screening call?"
              </div>
              <div className="flex items-center gap-2">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-bold">Use Suggestion</button>
                <button className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg text-xs font-bold">AI generated</button>
                <button className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg text-xs font-bold">+ AI generated candidate summary ...</button>
                <div className="flex-1"></div>
                <button className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg text-xs font-bold">Edit Message</button>
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-slate-100 bg-white shrink-0">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-4">
              <textarea 
                placeholder="Type your message..." 
                className="w-full bg-transparent border-none focus:outline-none text-sm resize-none h-12"
              ></textarea>
              <div className="flex items-center justify-between">
                <div className="flex gap-4">
                  <button className="flex items-center gap-2 text-slate-600 text-xs font-bold hover:text-blue-600">
                    <Paperclip size={16} /> Attach Job Description
                  </button>
                  <button className="flex items-center gap-2 text-slate-600 text-xs font-bold hover:text-blue-600">
                    <Calendar size={16} /> Schedule Interview
                  </button>
                </div>
                <div className="flex items-center gap-4">
                  <Smile size={20} className="text-slate-400" />
                  <button className="px-6 py-2 bg-blue-600 text-white rounded-lg text-sm font-bold flex items-center gap-2">
                    <Send size={16} /> Send Message
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar - Profile Info */}
        <div className="w-80 bg-white border-l border-slate-200 overflow-y-auto p-6 space-y-8">
          <div className="space-y-4">
            <div className="flex flex-col items-center text-center space-y-2">
              <AiAvatar seed="maria-khan-large" name="Maria Khan" className="w-20 h-20" size={160} />
              <div>
                <h3 className="text-lg font-bold text-slate-900">Maria Khan</h3>
                <p className="text-sm text-slate-500 font-medium">Senior Java Developer</p>
              </div>
            </div>
            <div className="space-y-3 pt-4">
              <div className="flex items-center gap-3 text-slate-600">
                <MapPin size={16} />
                <span className="text-sm">Dubai, UAE</span>
              </div>
              <div className="flex items-center gap-3 text-slate-600">
                <Briefcase size={16} />
                <span className="text-sm">8 years</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-slate-900">Engagement score</h4>
              <span className="px-2 py-0.5 bg-teal-50 text-teal-600 text-[10px] font-bold rounded">Engaged</span>
            </div>
            <div className="space-y-2">
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden flex">
                <div className="h-full bg-orange-400 w-1/4"></div>
                <div className="h-full bg-yellow-400 w-1/4"></div>
                <div className="h-full bg-teal-400 w-1/4"></div>
                <div className="h-full bg-blue-400 w-1/4"></div>
              </div>
              <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                <span>Cold</span>
                <span>Warm</span>
                <span>Engaged</span>
                <span>Active</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-bold text-slate-900">Recent activity</h4>
            <div className="space-y-3">
              {[
                { text: 'Opened campaign email', icon: Mail },
                { text: 'Clicked job link', icon: MousePointer2 },
                { text: 'Visited career site', icon: Globe },
              ].map((activity, idx) => (
                <div key={idx} className="flex items-center gap-3 text-slate-600">
                  <activity.icon size={16} />
                  <span className="text-xs font-medium">{activity.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3 pt-4">
            <h4 className="text-sm font-bold text-slate-900">Quick actions</h4>
            <button className="w-full py-2 border border-slate-200 rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-50">View Profile</button>
            <button className="w-full py-2 border border-slate-200 rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-50">Add to Campaign</button>
            <button className="w-full py-2 border border-slate-200 rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-50">Move to Pipeline Stage</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const TalentPoolsView: React.FC<{
  pools: any[];
  onLaunchCampaign: (poolId: string) => void;
  onCreatePool: () => void;
  onDeletePool: (poolId: string) => void;
}> = ({ pools, onLaunchCampaign, onCreatePool, onDeletePool }) => {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [filterLocation, setFilterLocation] = React.useState('All');
  const [filterEngagement, setFilterEngagement] = React.useState('All');
  const [viewingPool, setViewingPool] = React.useState<any>(null);
  const [editingPool, setEditingPool] = React.useState<any>(null);
  const [confirmDeleteId, setConfirmDeleteId] = React.useState<string | null>(null);
  const confirmDeletePool = pools.find(p => p.id === confirmDeleteId);

  const filteredPools = pools.filter(p => {
    const matchSearch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchLocation = filterLocation === 'All' || p.location === filterLocation;
    const matchEngagement = filterEngagement === 'All' || p.engagement.includes(filterEngagement);
    return matchSearch && matchLocation && matchEngagement;
  });

  const totalCandidates = CANDIDATES.length;
  const highEngagement = CANDIDATES.filter(c => c.engagementStatus === 'Active' || c.engagementStatus === 'Engaged').length;
  const locationsCount = new Set(CANDIDATES.map(c => c.location)).size;
  const activeCount = CANDIDATES.filter(c => c.engagementStatus === 'Active').length;

  const locations = ['All', ...Array.from(new Set(pools.map((p: any) => p.location))) as string[]];

  return (
    <div className="flex-1 overflow-y-auto p-8 relative">
      <div className="max-w-7xl mx-auto space-y-8">
        <section className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold text-slate-900">Quick Stats</h2>
            <button onClick={onCreatePool}
              className="bg-[#0d9488] hover:bg-teal-700 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors shadow-sm">
              <Plus size={18} /> Create Talent Pool
            </button>
          </div>
          <div className="grid grid-cols-4 gap-6">
            <StatCard label="Total Candidates"  value={totalCandidates} />
            <StatCard label="High Engagement"   value={highEngagement} />
            <StatCard label="Locations"         value={locationsCount} />
            <StatCard label="Active Candidates" value={activeCount} />
          </div>
        </section>

        <div className="flex gap-8">
          <div className="flex-1 space-y-6">
            {/* Filters */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <select value={filterLocation} onChange={e => setFilterLocation(e.target.value)}
                  className="pl-3 pr-8 py-1.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 bg-white appearance-none focus:outline-none hover:bg-slate-50">
                  {locations.map(l => <option key={l}>{l}</option>)}
                </select>
                <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>
              <div className="relative">
                <select value={filterEngagement} onChange={e => setFilterEngagement(e.target.value)}
                  className="pl-3 pr-8 py-1.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 bg-white appearance-none focus:outline-none hover:bg-slate-50">
                  {['All','Active','Warm','Engaged','Cold'].map(e => <option key={e}>{e}</option>)}
                </select>
                <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>
              <div className="relative ml-auto w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search Talent Pools"
                  className="w-full pl-9 pr-4 py-1.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20" />
              </div>
              <span className="text-xs text-slate-400">{filteredPools.length} of {pools.length} pools</span>
            </div>

            {/* Grid */}
            {filteredPools.length === 0 ? (
              <div className="text-center py-16 text-slate-400">
                <p className="text-lg font-medium">No pools match your filters</p>
                <p className="text-sm mt-1">Try adjusting search or create a new pool</p>
                <button onClick={onCreatePool} className="mt-4 px-6 py-2 bg-[#0d9488] text-white rounded-lg font-medium hover:bg-teal-700">
                  Create in AI Assistant
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-6">
                {filteredPools.map((pool: any) => (
                  <motion.div key={pool.id} initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }}
                    className={`bg-white p-5 rounded-xl border shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4 ${pool.isAI ? 'border-teal-200' : 'border-slate-200'}`}>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="font-bold text-slate-900 text-base leading-tight">{pool.name}</h3>
                        <p className="text-xs text-slate-400 mt-0.5">📍 {pool.location}</p>
                      </div>
                      {pool.isAI && (
                        <div className="flex items-center gap-1 bg-teal-50 text-teal-600 px-1.5 py-0.5 rounded text-[10px] font-bold uppercase border border-teal-100">
                          <Cpu size={10} /> AI
                        </div>
                      )}
                    </div>
                    <div className="space-y-2 text-sm text-slate-600">
                      <div className="flex items-center gap-2">
                        <Users size={15} className="text-slate-400" />
                        <span>{pool.candidatesCount.toLocaleString()} Candidates</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Zap size={15} className="text-slate-400" />
                        <div className="flex gap-1 flex-wrap">
                          {pool.engagement.map((e: string, idx: number) => (
                            <EngagementBadge key={`${pool.id}-${e}-${idx}`} type={e} />
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Megaphone size={15} className="text-slate-400" />
                        <span>{pool.activeCampaigns} Active Campaigns</span>
                      </div>
                    </div>
                    {pool.skills?.length > 0 && (
                      <div className="flex gap-1 flex-wrap">
                        {pool.skills.slice(0, 3).map((s: string) => (
                          <span key={s} className="px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-medium rounded">{s}</span>
                        ))}
                      </div>
                    )}
                    <div className="pt-2 border-t border-slate-100">
                      <p className="text-xs text-slate-500">Owner: <span className="font-medium text-slate-700">{pool.owner}</span></p>
                      <p className="text-xs text-slate-400">Last updated: {pool.lastUpdated}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-2 mt-auto">
                      <button onClick={() => setViewingPool(pool)} className="px-2 py-1.5 text-xs font-semibold border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors">View Pool</button>
                      <button onClick={() => onLaunchCampaign(pool.id)} className="px-2 py-1.5 text-xs font-semibold border border-teal-200 rounded-lg text-teal-700 hover:bg-teal-50 transition-colors">Launch Campaign</button>
                      <button onClick={() => setEditingPool(pool)} className="px-2 py-1.5 text-xs font-semibold border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors">Edit Pool</button>
                      <button onClick={() => setConfirmDeleteId(pool.id)} className="px-2 py-1.5 text-xs font-semibold border border-red-200 rounded-lg text-red-600 hover:bg-red-50 transition-colors flex items-center justify-center gap-1">
                        <Trash2 size={12} /> Delete
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* AI Insights Sidebar */}
          <aside className="w-80 shrink-0 space-y-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4 sticky top-6">
              <div className="flex items-center gap-2 text-slate-900">
                <Cpu size={20} className="text-blue-600" />
                <h2 className="font-bold">AI Insights</h2>
              </div>
              <div className="space-y-3">
                {[
                  { text: `AI recommends launching campaign for "${pools.sort((a: any, b: any) => b.candidatesCount - a.candidatesCount)[0]?.name}"` },
                  { text: `${pools.filter((p: any) => p.engagement.includes('Active')).length} pools have Active engagement — best time to outreach` },
                  { text: `Suggested new pool: "${pools[0]?.location || 'UAE'} ${pools[0]?.skills?.[0] || 'Tech'} Specialists"` },
                ].map((insight, idx) => (
                  <div key={idx} className="p-4 bg-blue-50/50 border border-blue-100 rounded-xl text-sm text-slate-700 leading-relaxed">
                    {insight.text}
                  </div>
                ))}
              </div>
              {pools.filter((p: any) => p.isAI).length > 0 && (
                <div className="p-4 bg-teal-50 border border-teal-100 rounded-xl">
                  <p className="text-xs font-bold text-teal-700 mb-2 flex items-center gap-1"><Cpu size={12} /> AI-Created Pools</p>
                  {pools.filter((p: any) => p.isAI).map((p: any) => (
                    <div key={p.id} className="flex items-center justify-between py-1">
                      <span className="text-xs text-teal-700">{p.name}</span>
                      <span className="text-xs font-bold text-teal-600">{p.candidatesCount}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>

      {/* ── View Pool Drawer ── */}
      {viewingPool && (
        <div className="fixed inset-0 z-50 flex justify-end" style={{ background: 'rgba(15,23,42,0.45)' }} onClick={() => setViewingPool(null)}>
          <div className="w-[480px] h-full bg-white shadow-2xl flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
              <div>
                <h2 className="font-bold text-slate-900 text-lg leading-tight">{viewingPool.name}</h2>
                <p className="text-xs text-slate-400 mt-0.5">📍 {viewingPool.location}</p>
              </div>
              <button onClick={() => setViewingPool(null)} className="p-2 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors">
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: 'Candidates', value: viewingPool.candidatesCount?.toLocaleString() },
                  { label: 'Active Campaigns', value: viewingPool.activeCampaigns },
                  { label: 'Min Experience', value: `${viewingPool.minExperience}+ yrs` },
                ].map(s => (
                  <div key={s.label} className="bg-slate-50 rounded-xl p-4 text-center border border-slate-100">
                    <p className="text-xl font-bold text-slate-900">{s.value}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{s.label}</p>
                  </div>
                ))}
              </div>

              {/* Details */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                <h3 className="text-sm font-bold text-slate-700">Pool Details</h3>
                <div className="grid grid-cols-2 gap-y-2 text-sm">
                  <span className="text-slate-500">Owner</span>
                  <span className="font-medium text-slate-800">{viewingPool.owner}</span>
                  <span className="text-slate-500">Last Updated</span>
                  <span className="font-medium text-slate-800">{viewingPool.lastUpdated}</span>
                  <span className="text-slate-500">AI-Created</span>
                  <span className="font-medium text-slate-800">{viewingPool.isAI ? 'Yes' : 'No'}</span>
                  <span className="text-slate-500">Engagement</span>
                  <div className="flex gap-1 flex-wrap">
                    {viewingPool.engagement?.map((e: string, i: number) => <EngagementBadge key={i} type={e} />)}
                  </div>
                </div>
              </div>

              {/* Skills */}
              {viewingPool.skills?.length > 0 && (
                <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                  <h3 className="text-sm font-bold text-slate-700">Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {viewingPool.skills.map((s: string) => (
                      <span key={s} className="px-3 py-1 bg-teal-50 border border-teal-100 text-teal-700 text-xs font-medium rounded-full">{s}</span>
                    ))}
                  </div>
                </div>
              )}

              {/* Sample Candidates */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                <h3 className="text-sm font-bold text-slate-700">Sample Candidates</h3>
                <div className="space-y-2">
                  {[
                    { name: 'Ahmed Al-Rashid', title: viewingPool.skills?.[0] || 'Specialist', exp: '8 yrs' },
                    { name: 'Sarah Johnson', title: viewingPool.skills?.[1] || 'Consultant', exp: '6 yrs' },
                    { name: 'Mohammed Hassan', title: viewingPool.skills?.[0] || 'Analyst', exp: '5 yrs' },
                  ].map(c => (
                    <div key={c.name} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-400 to-blue-500 flex items-center justify-center text-white text-xs font-bold">
                          {c.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-800">{c.name}</p>
                          <p className="text-xs text-slate-400">{c.title}</p>
                        </div>
                      </div>
                      <span className="text-xs text-slate-400">{c.exp}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex gap-3 px-6 py-4 border-t border-slate-100 bg-white">
              <button
                onClick={() => { setViewingPool(null); onLaunchCampaign(viewingPool.id); }}
                className="flex-1 py-2.5 bg-[#0d9488] hover:bg-teal-700 text-white text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2">
                <Megaphone size={15} /> Launch Campaign
              </button>
              <button
                onClick={() => { setViewingPool(null); setEditingPool(viewingPool); }}
                className="flex-1 py-2.5 border border-slate-200 text-slate-700 text-sm font-semibold rounded-lg hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
                <Edit size={15} /> Edit Pool
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Edit Pool Drawer ── */}
      {editingPool && (
        <div className="fixed inset-0 z-50 flex justify-end" style={{ background: 'rgba(15,23,42,0.45)' }} onClick={() => setEditingPool(null)}>
          <div className="w-[480px] h-full bg-white shadow-2xl flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
              <div>
                <h2 className="font-bold text-slate-900 text-lg">Edit Pool</h2>
                <p className="text-xs text-slate-400 mt-0.5">{editingPool.name}</p>
              </div>
              <button onClick={() => setEditingPool(null)} className="p-2 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors">
                <X size={18} />
              </button>
            </div>

            {/* Form */}
            <EditPoolForm pool={editingPool} onClose={() => setEditingPool(null)} />
          </div>
        </div>
      )}

      {/* ── Delete Confirmation Modal ── */}
      {confirmDeleteId && confirmDeletePool && (
        <>
          <div onClick={() => setConfirmDeleteId(null)} style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.45)', zIndex:60, backdropFilter:'blur(2px)' }} />
          <div style={{ position:'fixed', top:'50%', left:'50%', transform:'translate(-50%,-50%)', background:'white', borderRadius:'20px', padding:'32px', width:'420px', zIndex:70, boxShadow:'0 25px 60px rgba(0,0,0,0.2)', display:'flex', flexDirection:'column', gap:'20px' }}>
            <div style={{ width:'56px', height:'56px', background:'#fef2f2', borderRadius:'16px', display:'flex', alignItems:'center', justifyContent:'center' }}>
              <Trash2 size={26} color="#dc2626" />
            </div>
            <div>
              <h3 style={{ fontSize:'18px', fontWeight:'700', color:'#1e293b', margin:'0 0 6px' }}>Delete Pool?</h3>
              <p style={{ fontSize:'14px', color:'#64748b', margin:0, lineHeight:'1.6' }}>
                Are you sure you want to delete{' '}
                <strong style={{ color:'#1e293b' }}>"{confirmDeletePool.name}"</strong>? This will remove:
              </p>
            </div>
            <div style={{ background:'#fef2f2', borderRadius:'12px', padding:'14px 16px', display:'flex', flexDirection:'column', gap:'8px' }}>
              {[
                `${confirmDeletePool.candidatesCount} candidates from this pool`,
                `${confirmDeletePool.activeCampaigns} active campaign(s) linked`,
                'Pool from Campaign dropdown',
                'All pool stats and history',
              ].map((item, i) => (
                <div key={i} style={{ display:'flex', alignItems:'center', gap:'8px', fontSize:'13px', color:'#dc2626' }}>
                  <X size={12} /> <span>{item}</span>
                </div>
              ))}
            </div>
            <p style={{ fontSize:'12px', color:'#94a3b8', margin:0, fontStyle:'italic' }}>⚠️ This action cannot be undone.</p>
            <div style={{ display:'flex', gap:'10px' }}>
              <button
                onClick={() => { onDeletePool(confirmDeleteId); setConfirmDeleteId(null); setViewingPool(null); setEditingPool(null); }}
                style={{ flex:1, padding:'12px', background:'#dc2626', color:'white', border:'none', borderRadius:'10px', fontSize:'14px', fontWeight:'700', cursor:'pointer' }}>
                Yes, Delete Pool
              </button>
              <button
                onClick={() => setConfirmDeleteId(null)}
                style={{ flex:1, padding:'12px', background:'white', color:'#475569', border:'1px solid #e2e8f0', borderRadius:'10px', fontSize:'14px', fontWeight:'600', cursor:'pointer' }}>
                Cancel
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

const EditPoolForm: React.FC<{ pool: any; onClose: () => void }> = ({ pool, onClose }) => {
  const [name, setName] = React.useState(pool.name);
  const [owner, setOwner] = React.useState(pool.owner);
  const [count, setCount] = React.useState(String(pool.candidatesCount));
  const [engagement, setEngagement] = React.useState<string[]>(pool.engagement || []);
  const [saved, setSaved] = React.useState(false);

  const toggleEngagement = (tag: string) => {
    setEngagement(prev => prev.includes(tag) ? prev.filter(e => e !== tag) : [...prev, tag]);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => { onClose(); }, 900);
  };

  return (
    <>
      <div className="flex-1 overflow-y-auto p-6 space-y-5">
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide">Pool Name</label>
          <input value={name} onChange={e => setName(e.target.value)}
            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 text-slate-800" />
        </div>
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide">Owner</label>
          <input value={owner} onChange={e => setOwner(e.target.value)}
            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 text-slate-800" />
        </div>
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide">Candidate Count</label>
          <input type="number" value={count} onChange={e => setCount(e.target.value)} min={0}
            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 text-slate-800" />
        </div>
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide">Engagement Tags</label>
          <div className="flex gap-2 flex-wrap">
            {['Active','Warm','Engaged','Cold'].map(tag => (
              <button key={tag} onClick={() => toggleEngagement(tag)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${engagement.includes(tag) ? 'bg-teal-500 border-teal-500 text-white' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
                {tag}
              </button>
            ))}
          </div>
        </div>
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
          <p className="text-xs text-blue-700 font-medium">Changes will be reflected across all views and campaigns.</p>
        </div>
      </div>
      {/* Footer */}
      <div className="flex gap-3 px-6 py-4 border-t border-slate-100 bg-white">
        <button onClick={onClose}
          className="flex-1 py-2.5 border border-slate-200 text-slate-600 text-sm font-semibold rounded-lg hover:bg-slate-50 transition-colors">
          Cancel
        </button>
        <button onClick={handleSave}
          className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 ${saved ? 'bg-green-500 text-white' : 'bg-[#0d9488] hover:bg-teal-700 text-white'}`}>
          {saved ? <><CheckCircle size={15} /> Saved!</> : 'Save Changes'}
        </button>
      </div>
    </>
  );
};

const CampaignsView: React.FC<{
  pools: Array<{ id: string; name: string; count: number; engagement: string; location: string; skills: string[]; minExperience: number }>;
  selectedPoolId: string;
  onPoolSelect: (id: string) => void;
  onCampaignLaunched: (campaign: any) => void;
}> = ({ pools, selectedPoolId, onPoolSelect, onCampaignLaunched }) => {
  const selectedPool = pools.find(p => p.id === selectedPoolId) || pools[0];

  const [messageInstruction, setMessageInstruction] = React.useState('');
  const [subject, setSubject] = React.useState(`Exciting ${selectedPool?.skills[0] || 'Career'} Opportunities in ${selectedPool?.location || 'UAE'} — Let's Connect`);
  const [body, setBody] = React.useState(
    `Dear {{First Name}},\n\nI hope this message finds you well. I came across your profile and was impressed by your background in ${selectedPool?.skills[0] || 'your field'}.\n\nWe are currently building a talent pool of exceptional professionals in ${selectedPool?.location || 'UAE'}. Based on your profile, I believe you could be a great fit for upcoming opportunities with our clients.\n\nI'd love to schedule a brief 15-minute call this week.\n\nBest regards,\nRecruitment Smart Team\n📧 talent@recruitmentsmart.com`
  );
  const [scheduleOption, setScheduleOption] = React.useState<'immediate' | 'scheduled' | 'recurring'>('scheduled');
  const [scheduleTime, setScheduleTime] = React.useState('Tuesday 10:00 AM');
  const [timezone, setTimezone] = React.useState('Asia/Dubai (GST +4)');
  const [isLaunching, setIsLaunching] = React.useState(false);
  const [launched, setLaunched] = React.useState(false);
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [activeBranch, setActiveBranch] = React.useState<'none' | 'opened' | 'noresponse' | 'interested' | 'unsubscribe'>('none');
  const [showBranchResult, setShowBranchResult] = React.useState(false);
  const [myCampaigns, setMyCampaigns] = React.useState([
    { id:'mc1', name:'Software Engineers UAE',   audience:245, status:'active'   as 'active'|'hold'|'inactive', sentAt:'2 days ago',  openRate:'64%', responses:18 },
    { id:'mc2', name:'Data Scientists Europe',   audience:290, status:'active'   as 'active'|'hold'|'inactive', sentAt:'4 days ago',  openRate:'58%', responses:12 },
    { id:'mc3', name:'Backend Engineers Dubai',  audience:180, status:'hold'     as 'active'|'hold'|'inactive', sentAt:'1 week ago',  openRate:'45%', responses:6  },
    { id:'mc4', name:'Product Managers India',   audience:120, status:'inactive' as 'active'|'hold'|'inactive', sentAt:'2 weeks ago', openRate:'38%', responses:3  },
    { id:'mc5', name:'Cloud Architects UAE',     audience:95,  status:'active'   as 'active'|'hold'|'inactive', sentAt:'3 days ago',  openRate:'72%', responses:21 },
  ]);
  const [filterStatus, setFilterStatus] = React.useState<'all'|'active'|'hold'|'inactive'>('all');
  const handleStatusChange = (id: string, newStatus: 'active'|'hold'|'inactive') => {
    setMyCampaigns(prev => prev.map(c => c.id === id ? { ...c, status: newStatus } : c));
  };

  const handleBranchClick = (branch: 'opened' | 'noresponse' | 'interested' | 'unsubscribe') => {
    setActiveBranch(branch);
    setShowBranchResult(true);
    setTimeout(() => { setShowBranchResult(false); setActiveBranch('none'); }, 5000);
  };

  React.useEffect(() => {
    if (selectedPool) {
      setSubject(`Exciting ${selectedPool.skills[0]} Opportunities in ${selectedPool.location} — Let's Connect`);
      setBody(
        `Dear {{First Name}},\n\nI hope this message finds you well. I came across your profile and was impressed by your background in ${selectedPool.skills[0]}.\n\nWe are building a talent pool of exceptional ${selectedPool.skills[0]} professionals in ${selectedPool.location}. Based on your profile, I believe you could be a great fit for upcoming opportunities with our clients.\n\nI'd love to schedule a brief 15-minute call this week.\n\nBest regards,\nRecruitment Smart Team\n📧 talent@recruitmentsmart.com`
      );
      setLaunched(false);
    }
  }, [selectedPoolId]);

  const handleGenerate = async () => {
    if (!messageInstruction.trim()) { alert('Please type an instruction first'); return; }
    setIsGenerating(true);
    await new Promise(r => setTimeout(r, 1500));
    setSubject(`${messageInstruction.split(' ').slice(0, 5).join(' ')} — ${selectedPool.location}`);
    setBody(`Dear {{First Name}},\n\n${messageInstruction}\n\nWe have ${selectedPool.count} exceptional ${selectedPool.skills[0]} professionals in our ${selectedPool.name} talent pool.\n\nI'd love to connect and share more about these exclusive roles.\n\nBest regards,\nRecruitment Smart Team\n📧 talent@recruitmentsmart.com`);
    setIsGenerating(false);
    setMessageInstruction('');
  };

  const handleLaunch = async () => {
    if (isLaunching || launched) return;
    setIsLaunching(true);
    await new Promise(r => setTimeout(r, 1200));
    onCampaignLaunched({
      id: `camp-${Date.now()}`,
      poolId: selectedPool.id,
      poolName: selectedPool.name,
      subject,
      audienceCount: selectedPool.count,
      location: selectedPool.location,
      sentAt: 'Just now',
      status: scheduleOption === 'immediate' ? 'Sent' as const : 'Scheduled' as const,
    });
    setLaunched(true);
    setIsLaunching(false);
    setMyCampaigns(prev => [{
      id: `mc-${Date.now()}`,
      name: selectedPool.name,
      audience: selectedPool.count,
      status: 'active' as const,
      sentAt: 'Just now',
      openRate: '0%',
      responses: 0,
    }, ...prev]);
  };

  const reach = selectedPool.engagement === 'Active' ? 98 : selectedPool.engagement === 'Engaged' ? 92 : selectedPool.engagement === 'Warm' ? 85 : 72;
  const conversion = selectedPool.engagement === 'Active' ? 18 : selectedPool.engagement === 'Engaged' ? 14 : selectedPool.engagement === 'Warm' ? 10 : 6;

  const insights = [
    { icon: Bell,     title: 'Optimal Timing',         text: 'Best send time: Tuesday 9 AM',    color: 'text-emerald-600', bg: 'bg-emerald-50', desc: `Based on ${selectedPool.location} candidate activity patterns.` },
    { icon: BarChart3, title: 'Performance Prediction', text: `Expected open rate: ${reach === 98 ? '74%' : reach === 92 ? '68%' : reach === 85 ? '62%' : '45%'}`, color: 'text-blue-600', bg: 'bg-blue-50', desc: `${selectedPool.count} candidates in ${selectedPool.name}.` },
    { icon: Zap,      title: 'Subject Line Tip',        text: `Try: "Exclusive ${selectedPool.skills[0]} Role in ${selectedPool.location}"`, color: 'text-orange-600', bg: 'bg-orange-50', desc: 'AI-recommended subject line variation.' },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-8 bg-slate-50">
      <div className="max-w-[1600px] mx-auto space-y-6">

        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-900">Create AI Campaign</h1>
          <div className="flex gap-3">
            <button onClick={() => alert('Campaign saved as draft!')}
              className="px-6 py-2.5 border border-[#0d9488] text-[#0d9488] rounded-xl font-semibold hover:bg-teal-50 transition-all">
              Save Draft
            </button>
            <button onClick={handleLaunch} disabled={isLaunching}
              className={`px-6 py-2.5 rounded-xl font-semibold transition-all flex items-center gap-2 ${launched ? 'bg-emerald-500 text-white cursor-not-allowed' : isLaunching ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-[#0d9488] text-white hover:bg-teal-700 shadow-md'}`}>
              {launched ? '✓ Campaign Launched!' : isLaunching ? '⏳ Launching...' : 'Launch Campaign'}
            </button>
          </div>
        </div>

        {/* Success banner */}
        {launched && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center text-lg">✅</div>
            <div>
              <p className="font-bold text-emerald-800">Campaign Successfully Launched!</p>
              <p className="text-sm text-emerald-600">
                {scheduleOption === 'immediate'
                  ? `Sending now to ${selectedPool.count} candidates in ${selectedPool.name}`
                  : `Scheduled for ${scheduleTime} · ${selectedPool.count} candidates · ${selectedPool.name}`}
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-12 gap-6">

          {/* ── LEFT COLUMN ── */}
          <div className="col-span-4 space-y-6">

            {/* Step 1 */}
            <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
              <h2 className="text-lg font-bold text-slate-900">Step 1: Choose Audience</h2>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-600">Select talent pool</label>
                <div className="relative">
                  <select value={selectedPoolId} onChange={e => { onPoolSelect(e.target.value); setLaunched(false); }}
                    className="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-teal-500/20">
                    {pools.map(pool => <option key={pool.id} value={pool.id}>{pool.name}</option>)}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                </div>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 space-y-3">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Quick pool info</p>
                <div className="flex items-center justify-between">
                  <div className="flex gap-2 flex-wrap">
                    <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-xs font-semibold">Candidates: {selectedPool.count}</span>
                    <span className={`px-2 py-0.5 rounded text-xs font-semibold ${selectedPool.engagement === 'Active' ? 'bg-emerald-100 text-emerald-700' : selectedPool.engagement === 'Engaged' ? 'bg-blue-100 text-blue-700' : selectedPool.engagement === 'Warm' ? 'bg-orange-100 text-orange-700' : 'bg-slate-100 text-slate-600'}`}>
                      Engagement: {selectedPool.engagement}
                    </span>
                  </div>
                  <button className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 hover:bg-white transition-colors">View Pool</button>
                </div>
                <div className="flex gap-1 flex-wrap">
                  <span className="text-xs text-slate-400">Skills:</span>
                  {selectedPool.skills.slice(0, 3).map(s => (
                    <span key={s} className="px-2 py-0.5 bg-teal-50 text-teal-700 rounded text-xs font-medium">{s}</span>
                  ))}
                </div>
                <p className="text-xs text-slate-400">📍 {selectedPool.location}</p>
              </div>
            </section>

            {/* Step 2 */}
            <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
              <h2 className="text-lg font-bold text-slate-900">Step 2: Generate Campaign Message</h2>
              <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl space-y-3">
                <div className="flex items-center gap-2 text-blue-600 font-bold text-sm"><Cpu size={16} /> AI Prompt</div>
                <textarea value={messageInstruction} onChange={e => setMessageInstruction(e.target.value)}
                  placeholder={`e.g. "Create an outreach email inviting ${selectedPool.skills[0]} in ${selectedPool.location} to explore new opportunities."`}
                  rows={3} className="w-full text-sm text-slate-700 bg-transparent border-none focus:outline-none resize-none placeholder-blue-300" />
                <button onClick={handleGenerate} disabled={isGenerating}
                  className={`w-full py-2 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-2 ${isGenerating ? 'bg-blue-100 text-blue-400 cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
                  {isGenerating ? '⏳ Generating...' : '✨ Generate Message'}
                </button>
              </div>
              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Subject Line</label>
                  <input value={subject} onChange={e => setSubject(e.target.value)}
                    className="w-full p-3 border border-slate-200 rounded-lg text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500/20" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Email Body</label>
                  <textarea value={body} onChange={e => setBody(e.target.value)} rows={8}
                    className="w-full p-3 border border-slate-200 rounded-lg text-sm text-slate-700 leading-relaxed focus:outline-none focus:ring-2 focus:ring-teal-500/20 resize-none font-mono" />
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setSubject(`Exciting ${selectedPool.skills[0]} Opportunities in ${selectedPool.location} — Let's Connect`)}
                    className="flex-1 flex items-center justify-center gap-2 py-2 border border-slate-200 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50">
                    <Zap size={16} className="rotate-12" /> Regenerate
                  </button>
                  <button onClick={() => alert('Template editor opening...')}
                    className="flex-1 flex items-center justify-center gap-2 py-2 border border-slate-200 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50">
                    <Settings size={16} /> Edit Template
                  </button>
                </div>
                <div className="space-y-2">
                  <span className="text-xs font-medium text-slate-500">Available personalization tags</span>
                  <div className="flex gap-2 flex-wrap">
                    {['{{First Name}}', '{{Role}}', '{{Company}}', '{{Location}}'].map(tag => (
                      <button key={tag} onClick={() => setBody(b => b + ` ${tag}`)}
                        className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs font-mono hover:bg-teal-50 hover:text-teal-700 transition-all">
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* ── MIDDLE COLUMN ── */}
          <div className="col-span-5 space-y-6">

            {/* Step 3 */}
            <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6 overflow-hidden">
              <h2 className="text-lg font-bold text-slate-900">Step 3: Campaign Automation</h2>

              {/* Hint */}
              <div className="flex items-center gap-2 px-3 py-2 bg-blue-50 rounded-lg border border-blue-100">
                <span className="text-blue-500 text-sm">👆</span>
                <p className="text-xs text-blue-600 font-medium">Click any branch below to simulate what the system does automatically</p>
              </div>

              {/* Branch result panel */}
              {showBranchResult && (
                <div className={`p-4 rounded-xl border animate-in slide-in-from-top-2 fade-in duration-300 ${
                  activeBranch === 'opened'      ? 'bg-orange-50 border-orange-200' :
                  activeBranch === 'noresponse'  ? 'bg-red-50 border-red-200' :
                  activeBranch === 'interested'  ? 'bg-emerald-50 border-emerald-200' :
                  'bg-slate-50 border-slate-200'
                }`}>
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs font-bold text-slate-600 uppercase tracking-widest">⚡ System automatically does:</p>
                    <button onClick={() => { setShowBranchResult(false); setActiveBranch('none'); }} className="text-slate-400 hover:text-slate-600 text-sm">✕</button>
                  </div>

                  {activeBranch === 'opened' && (
                    <div className="space-y-2">
                      {['📧 Detects: Candidate opened email at 9:14 AM','📎 Auto-sends: Job details with full role description','⏳ Waits 48 hours for reply','🔔 Notifies recruiter if no reply after 48 hours'].map((step, i) => (
                        <div key={i} className="flex items-start gap-2 text-sm text-slate-700 animate-in fade-in duration-300" style={{ animationDelay: `${i * 150}ms` }}>
                          <span className="text-orange-500 font-bold shrink-0">{i + 1}.</span>{step}
                        </div>
                      ))}
                      <div className="mt-3 pt-3 border-t border-orange-200">
                        <p className="text-xs font-bold text-orange-600">👤 Recruiter steps in: Only when notified</p>
                      </div>
                    </div>
                  )}

                  {activeBranch === 'noresponse' && (
                    <div className="space-y-2">
                      {['🔍 Detects: No open after 3 days','📧 Auto-sends: Reminder with different subject line','⏳ Waits 2 more days','🔔 Notifies recruiter to try WhatsApp or phone instead'].map((step, i) => (
                        <div key={i} className="flex items-start gap-2 text-sm text-slate-700 animate-in fade-in duration-300" style={{ animationDelay: `${i * 150}ms` }}>
                          <span className="text-red-500 font-bold shrink-0">{i + 1}.</span>{step}
                        </div>
                      ))}
                      <div className="mt-3 pt-3 border-t border-red-200">
                        <p className="text-xs font-bold text-red-600">👤 Recruiter steps in: Only for persistent follow-up</p>
                      </div>
                    </div>
                  )}

                  {activeBranch === 'interested' && (
                    <div className="space-y-2">
                      {['💬 Detects: Positive reply received','⬆️ Auto-moves: Lead → Engaged stage in Pipeline','📊 Updates engagement score to Active (85+)','🔔 Notifies recruiter with full profile + conversation','📅 Suggests: Schedule screening interview'].map((step, i) => (
                        <div key={i} className="flex items-start gap-2 text-sm text-slate-700 animate-in fade-in duration-300" style={{ animationDelay: `${i * 150}ms` }}>
                          <span className="text-emerald-500 font-bold shrink-0">{i + 1}.</span>{step}
                        </div>
                      ))}
                      <div className="mt-3 pt-3 border-t border-emerald-200">
                        <p className="text-xs font-bold text-emerald-600">👤 Recruiter steps in: Schedule interview — candidate is ready! ✅</p>
                      </div>
                    </div>
                  )}

                  {activeBranch === 'unsubscribe' && (
                    <div className="space-y-2">
                      {['🚫 Detects: Unsubscribe clicked','⛔ Immediately stops ALL communication','📋 Marks candidate as "Do Not Contact"','🔒 GDPR compliant — logged with timestamp','🗑️ Removed from all active campaigns automatically'].map((step, i) => (
                        <div key={i} className="flex items-start gap-2 text-sm text-slate-700 animate-in fade-in duration-300" style={{ animationDelay: `${i * 150}ms` }}>
                          <span className="text-slate-500 font-bold shrink-0">{i + 1}.</span>{step}
                        </div>
                      ))}
                      <div className="mt-3 pt-3 border-t border-slate-200">
                        <p className="text-xs font-bold text-slate-600">👤 Recruiter steps in: Never — fully automated compliance</p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Interactive diagram */}
              <div className="relative flex flex-col items-center py-4 min-h-[580px]">
                <div className="z-10 flex flex-col items-center w-full">

                  {/* Campaign Sent */}
                  <div className="mb-8">
                    <div className="px-6 py-2.5 bg-teal-50 border-2 border-teal-500 rounded-full text-teal-700 text-sm font-bold flex items-center gap-2 shadow-sm">
                      <Mail size={16} /> Campaign Sent
                    </div>
                  </div>

                  {/* Arrow down */}
                  <div className="w-0.5 h-8 bg-slate-300 mb-2"></div>
                  <div className="w-3 h-3 border-r-2 border-b-2 border-slate-400 rotate-45 -mt-3 mb-6"></div>

                  {/* Candidate Action? */}
                  <div className="mb-10">
                    <div className="px-6 py-2.5 bg-white border-2 border-slate-300 rounded-full text-slate-700 text-sm font-bold flex items-center gap-2 shadow-sm">
                      <Sparkles size={16} className="text-orange-400" /> Candidate Action?
                    </div>
                  </div>

                  {/* 4 branch rows */}
                  <div className="w-full space-y-6 px-2">

                    {/* Row 1: Opened Email */}
                    <div className="flex items-center gap-3 justify-between">
                      <button onClick={() => handleBranchClick('opened')}
                        className={`flex-1 px-4 py-2.5 rounded-full text-sm font-bold flex items-center gap-2 shadow-sm border-2 transition-all active:scale-95 cursor-pointer ${
                          activeBranch === 'opened' ? 'bg-orange-100 border-orange-500 text-orange-700 scale-105 shadow-md' : 'bg-white border-orange-300 text-slate-700 hover:bg-orange-50 hover:border-orange-400'
                        }`}>
                        <Mail size={15} className="text-orange-500" /> Opened Email
                        {activeBranch === 'opened' && <span className="ml-auto text-orange-500 animate-pulse">●</span>}
                      </button>
                      <div className={`flex items-center gap-1 transition-all ${activeBranch === 'opened' ? 'text-orange-500' : 'text-slate-300'}`}>
                        <div className="w-8 h-0.5 bg-current"></div>
                        <div className="w-0 h-0 border-l-8 border-l-current border-y-4 border-y-transparent"></div>
                      </div>
                      <div className={`flex-1 px-4 py-2.5 rounded-full text-sm font-bold flex items-center gap-2 shadow-sm border-2 transition-all ${
                        activeBranch === 'opened' ? 'bg-teal-100 border-teal-600 text-teal-700 scale-105 shadow-md' : 'bg-white border-teal-400 text-teal-700'
                      }`}>
                        <Mail size={15} className="text-teal-600" /> Send Job Details
                      </div>
                    </div>

                    {/* Row 2: No Response */}
                    <div className="flex items-center gap-3 justify-between">
                      <button onClick={() => handleBranchClick('noresponse')}
                        className={`flex-1 px-4 py-2.5 rounded-full text-sm font-bold flex items-center gap-2 shadow-sm border-2 transition-all active:scale-95 cursor-pointer ${
                          activeBranch === 'noresponse' ? 'bg-red-100 border-red-500 text-red-700 scale-105 shadow-md' : 'bg-white border-slate-300 text-slate-700 hover:bg-red-50 hover:border-red-300'
                        }`}>
                        <Clock size={15} className="text-red-500" /> No Response (3 days)
                        {activeBranch === 'noresponse' && <span className="ml-auto text-red-500 animate-pulse">●</span>}
                      </button>
                      <div className={`flex items-center gap-1 transition-all ${activeBranch === 'noresponse' ? 'text-red-400' : 'text-slate-300'}`}>
                        <div className="w-8 h-0.5 bg-current"></div>
                        <div className="w-0 h-0 border-l-8 border-l-current border-y-4 border-y-transparent"></div>
                      </div>
                      <div className={`flex-1 px-4 py-2.5 rounded-full text-sm font-bold flex items-center gap-2 shadow-sm border-2 transition-all ${
                        activeBranch === 'noresponse' ? 'bg-teal-100 border-teal-600 text-teal-700 scale-105 shadow-md' : 'bg-white border-teal-400 text-teal-700'
                      }`}>
                        <Mail size={15} className="text-teal-600" /> Send Reminder Message
                      </div>
                    </div>

                    {/* Row 3: Interested Response */}
                    <div className="flex items-center gap-3 justify-between">
                      <button onClick={() => handleBranchClick('interested')}
                        className={`flex-1 px-4 py-2.5 rounded-full text-sm font-bold flex items-center gap-2 shadow-sm border-2 transition-all active:scale-95 cursor-pointer ${
                          activeBranch === 'interested' ? 'bg-emerald-100 border-emerald-500 text-emerald-700 scale-105 shadow-md' : 'bg-white border-teal-400 text-slate-700 hover:bg-emerald-50 hover:border-emerald-400'
                        }`}>
                        <MessageSquare size={15} className="text-teal-600" /> Interested Response
                        {activeBranch === 'interested' && <span className="ml-auto text-emerald-500 animate-pulse">●</span>}
                      </button>
                      <div className={`flex items-center gap-1 transition-all ${activeBranch === 'interested' ? 'text-emerald-500' : 'text-slate-300'}`}>
                        <div className="w-8 h-0.5 bg-current"></div>
                        <div className="w-0 h-0 border-l-8 border-l-current border-y-4 border-y-transparent"></div>
                      </div>
                      <div className={`flex-1 px-4 py-2.5 rounded-full text-sm font-bold flex items-center gap-2 shadow-sm border-2 transition-all ${
                        activeBranch === 'interested' ? 'bg-teal-100 border-teal-600 text-teal-700 scale-105 shadow-md' : 'bg-white border-teal-400 text-teal-700'
                      }`}>
                        <Bell size={15} className="text-teal-600" /> Notify Recruiter
                      </div>
                    </div>

                    {/* Row 4: Unsubscribe */}
                    <div className="flex items-center gap-3 justify-between">
                      <button onClick={() => handleBranchClick('unsubscribe')}
                        className={`flex-1 px-4 py-2.5 rounded-full text-sm font-bold flex items-center gap-2 shadow-sm border-2 transition-all active:scale-95 cursor-pointer ${
                          activeBranch === 'unsubscribe' ? 'bg-slate-200 border-slate-500 text-slate-700 scale-105 shadow-md' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-slate-400'
                        }`}>
                        <LogOut size={15} className="text-red-500" /> Unsubscribe
                        {activeBranch === 'unsubscribe' && <span className="ml-auto text-slate-500 animate-pulse">●</span>}
                      </button>
                      <div className={`flex items-center gap-1 transition-all ${activeBranch === 'unsubscribe' ? 'text-slate-400' : 'text-slate-300'}`}>
                        <div className="w-8 h-0.5 bg-current"></div>
                        <div className="w-0 h-0 border-l-8 border-l-current border-y-4 border-y-transparent"></div>
                      </div>
                      <div className={`flex-1 px-4 py-2.5 rounded-full text-sm font-bold flex items-center gap-2 shadow-sm border-2 transition-all ${
                        activeBranch === 'unsubscribe' ? 'bg-red-200 border-red-500 text-red-800 scale-105 shadow-md' : 'bg-red-100 border-red-300 text-red-800'
                      }`}>
                        <Ban size={15} className="text-red-600" /> Stop Campaign
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </section>

            {/* Step 4 */}
            <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
              <h2 className="text-lg font-bold text-slate-900">Step 4: Schedule Campaign</h2>
              <p className="text-sm text-slate-500">Schedule your candidate outreach.</p>
              <div className="space-y-4">
                <label className="flex items-center gap-3 cursor-pointer" onClick={() => setScheduleOption('immediate')}>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${scheduleOption === 'immediate' ? 'border-teal-600' : 'border-slate-300'}`}>
                    {scheduleOption === 'immediate' && <div className="w-2.5 h-2.5 rounded-full bg-teal-600" />}
                  </div>
                  <span className="text-sm font-medium text-slate-700">Send Immediately</span>
                </label>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 cursor-pointer" onClick={() => setScheduleOption('scheduled')}>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${scheduleOption === 'scheduled' ? 'border-teal-600' : 'border-slate-300'}`}>
                      {scheduleOption === 'scheduled' && <div className="w-2.5 h-2.5 rounded-full bg-teal-600" />}
                    </div>
                    <span className="text-sm font-medium text-slate-700">Schedule Date and Time</span>
                  </label>
                  {scheduleOption === 'scheduled' && (
                    <div className="ml-8">
                      <div className="relative">
                        <select value={scheduleTime} onChange={e => setScheduleTime(e.target.value)}
                          className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-sm appearance-none focus:outline-none">
                          {['Tuesday 9:00 AM','Tuesday 10:00 AM','Wednesday 9:00 AM','Wednesday 10:00 AM','Thursday 9:00 AM','Monday 10:00 AM'].map(t => (
                            <option key={t}>{t}</option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                      </div>
                    </div>
                  )}
                </div>
                <label className="flex items-center gap-3 cursor-pointer" onClick={() => setScheduleOption('recurring')}>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${scheduleOption === 'recurring' ? 'border-teal-600' : 'border-slate-300'}`}>
                    {scheduleOption === 'recurring' && <div className="w-2.5 h-2.5 rounded-full bg-teal-600" />}
                  </div>
                  <span className="text-sm font-medium text-slate-700">Recurring Campaign</span>
                </label>
                <div className="space-y-2 pt-2 ml-8">
                  <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Timezone</label>
                  <div className="relative">
                    <select value={timezone} onChange={e => setTimezone(e.target.value)}
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-sm appearance-none focus:outline-none">
                      {['Asia/Dubai (GST +4)','Asia/Riyadh (AST +3)','Europe/London (GMT +0)','America/New_York (EST -5)','Asia/Singapore (SGT +8)'].map(tz => (
                        <option key={tz}>{tz}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* ── RIGHT COLUMN ── */}
          <div className="col-span-3 space-y-6">
            <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-6">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-blue-50 rounded-lg"><Cpu size={20} className="text-blue-600" /></div>
                <h2 className="text-lg font-bold text-slate-900">AI Campaign Insights</h2>
              </div>
              <div className="space-y-4">
                {insights.map((insight, i) => (
                  <div key={i} className="p-5 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 ${insight.bg} rounded-xl flex items-center justify-center`}>
                        <insight.icon size={20} className={insight.color} />
                      </div>
                      <span className="text-sm font-bold text-slate-900">{insight.title}</span>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-slate-800">{insight.text}</p>
                      <p className="text-xs text-slate-500 leading-relaxed">{insight.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-blue-50/50 border border-blue-100 p-5 rounded-2xl space-y-3">
                <h3 className="text-xs font-bold text-blue-700 uppercase tracking-widest">Engagement Forecast</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold text-slate-600"><span>REACH</span><span>{reach}%</span></div>
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 transition-all duration-700" style={{ width: `${reach}%` }} />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold text-slate-600"><span>CONVERSION</span><span>{conversion}%</span></div>
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 transition-all duration-700" style={{ width: `${conversion}%` }} />
                  </div>
                </div>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl space-y-2 border border-slate-100">
                <p className="text-xs font-bold text-slate-600 uppercase tracking-widest">Campaign Summary</p>
                {[
                  { label: 'Pool',      value: selectedPool.name },
                  { label: 'Audience',  value: `${selectedPool.count} candidates` },
                  { label: 'Location',  value: selectedPool.location },
                  { label: 'Schedule',  value: scheduleOption === 'immediate' ? 'Send immediately' : scheduleTime },
                  { label: 'Timezone',  value: timezone.split('(')[0].trim() },
                ].map((row, i) => (
                  <div key={i} className="flex justify-between text-xs">
                    <span className="text-slate-400 font-bold">{row.label}:</span>
                    <span className="text-slate-700 font-medium text-right max-w-[140px] truncate">{row.value}</span>
                  </div>
                ))}
              </div>
              <button onClick={handleLaunch} disabled={isLaunching || launched}
                className={`w-full py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${launched ? 'bg-emerald-500 text-white cursor-not-allowed' : isLaunching ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-[#0d9488] text-white hover:bg-teal-700 shadow-md'}`}>
                {launched ? '✓ Campaign Launched!' : isLaunching ? '⏳ Launching...' : 'Launch Campaign →'}
              </button>
              <div className="p-3 bg-slate-50 rounded-xl text-[10px] text-slate-400 italic leading-relaxed">
                AI insights powered by Recruitment Smart's algorithms analyzing 10M+ candidate interactions.
              </div>
            </section>

            {/* My Campaigns */}
            <section className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-slate-900">My Campaigns</h2>
                  <span className="text-xs text-slate-400">{myCampaigns.length} total</span>
                </div>

                {/* Status count pills */}
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { status:'active',   label:'Active',   count: myCampaigns.filter(c => c.status==='active').length,   bg:'bg-emerald-50', text:'text-emerald-700', border:'border-emerald-200' },
                    { status:'hold',     label:'On Hold',  count: myCampaigns.filter(c => c.status==='hold').length,     bg:'bg-amber-50',   text:'text-amber-700',   border:'border-amber-200'   },
                    { status:'inactive', label:'Inactive', count: myCampaigns.filter(c => c.status==='inactive').length, bg:'bg-slate-100',  text:'text-slate-600',   border:'border-slate-200'   },
                  ].map(s => (
                    <button key={s.status}
                      onClick={() => setFilterStatus(filterStatus === s.status ? 'all' : s.status as any)}
                      className={`p-2 rounded-xl border text-center transition-all ${s.bg} ${s.border} ${filterStatus === s.status ? 'ring-2 ring-offset-1 ring-teal-400 scale-105' : 'hover:opacity-80'}`}>
                      <p className={`text-lg font-bold ${s.text}`}>{s.count}</p>
                      <p className={`text-[10px] font-semibold ${s.text}`}>{s.label}</p>
                    </button>
                  ))}
                </div>

                {filterStatus !== 'all' && (
                  <button onClick={() => setFilterStatus('all')}
                    className="w-full text-xs text-slate-400 hover:text-slate-600 transition-all">
                    Show all campaigns ✕
                  </button>
                )}
              </div>

              {/* Campaign list */}
              <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
                {myCampaigns
                  .filter(c => filterStatus === 'all' || c.status === filterStatus)
                  .map(campaign => (
                  <div key={campaign.id}
                    className="p-3 border border-slate-100 rounded-xl bg-slate-50/50 space-y-2 hover:bg-white hover:shadow-sm transition-all">

                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2 flex-1 min-w-0">
                        <div className={`w-2 h-2 rounded-full shrink-0 mt-0.5 ${
                          campaign.status === 'active'   ? 'bg-emerald-500 animate-pulse' :
                          campaign.status === 'hold'     ? 'bg-amber-400' : 'bg-slate-300'
                        }`} />
                        <p className="text-xs font-bold text-slate-800 leading-tight truncate">{campaign.name}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-[10px] text-slate-400 ml-4">
                      <span>👥 {campaign.audience}</span>
                      <span>📬 {campaign.openRate}</span>
                      <span>💬 {campaign.responses} replies</span>
                      <span className="ml-auto">{campaign.sentAt}</span>
                    </div>

                    <div className="flex gap-1.5 ml-4">
                      {(['active','hold','inactive'] as const).map(s => (
                        <button key={s} onClick={() => handleStatusChange(campaign.id, s)}
                          className={`flex-1 py-1 text-[10px] font-bold rounded-lg border transition-all ${
                            campaign.status === s
                              ? s === 'active'   ? 'bg-emerald-500 text-white border-emerald-500'
                              : s === 'hold'     ? 'bg-amber-400 text-white border-amber-400'
                              :                    'bg-slate-400 text-white border-slate-400'
                              : 'bg-white text-slate-400 border-slate-200 hover:border-slate-300'
                          }`}>
                          {s === 'active' ? '▶ Active' : s === 'hold' ? '⏸ Hold' : '⏹ Off'}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-[10px] text-slate-400 italic text-center border-t border-slate-100 pt-3">
                Click ▶ ⏸ ⏹ to change campaign status
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};


const CampaignIntelligenceView = () => {
  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-slate-50">
      {/* Header */}
      <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center text-slate-400">
            <ChevronRight size={18} className="rotate-180" />
          </div>
          <h1 className="text-xl font-bold text-slate-900">Campaign Performance Dashboard</h1>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 px-3 py-1.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 bg-white">
            <Calendar size={14} />
            Last 30 Days.
            <ChevronDown size={14} />
          </div>
          <FilterButton label="Campaign" />
          <FilterButton label="Talent Pool" />
          <FilterButton label="Job Role" />
          <FilterButton label="Location" />
          <FilterButton label="Channel" />
          
            <div className="flex items-center gap-4 ml-4">
              <div className="relative">
                <Bell size={20} className="text-slate-600" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
              </div>
              <AiAvatar seed="dashboard-user" name="Sarah Jenkins" className="w-8 h-8" />
            </div>
        </div>
      </header>

      <div className="flex-1 overflow-auto p-8 space-y-8">
        <div className="flex flex-col gap-8">
          {/* KPI Row */}
          <section className="space-y-4">
            <h2 className="text-lg font-bold text-slate-900">Campaign Performance Overview</h2>
            <div className="grid grid-cols-5 gap-6">
              {CAMPAIGN_KPIS.map((kpi, idx) => (
                <CampaignKPICard key={idx} kpi={kpi} />
              ))}
            </div>
          </section>

          <div className="grid grid-cols-12 gap-8">
            {/* Main Content */}
            <div className="col-span-9 space-y-8">
              {/* Funnel Chart */}
              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                <h3 className="font-bold text-slate-900">Recruitment Campaign Funnel</h3>
                <FunnelChart />
              </div>

              {/* Middle Row Charts */}
              <div className="grid grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-slate-900">Engagement by Channel</h3>
                    <div className="flex gap-4">
                      <div className="flex items-center gap-1.5">
                        <div className="w-3 h-3 rounded-sm bg-blue-600"></div>
                        <span className="text-[10px] font-bold text-slate-500 uppercase">Open rate</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="w-3 h-3 rounded-sm bg-teal-500"></div>
                        <span className="text-[10px] font-bold text-slate-500 uppercase">Click rate</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="w-3 h-3 rounded-sm bg-emerald-400"></div>
                        <span className="text-[10px] font-bold text-slate-500 uppercase">Response rate</span>
                      </div>
                    </div>
                  </div>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={ENGAGEMENT_BY_CHANNEL}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 'bold' }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10 }} unit="%" />
                        <Tooltip />
                        <Bar dataKey="open" fill="#2563eb" radius={[2, 2, 0, 0]} barSize={40} />
                        <Bar dataKey="click" fill="#14b8a6" radius={[2, 2, 0, 0]} barSize={40} />
                        <Bar dataKey="response" fill="#34d399" radius={[2, 2, 0, 0]} barSize={40} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                  <h3 className="font-bold text-slate-900">Candidate Source Attribution</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={SOURCE_ATTRIBUTION} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                        <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} unit="%" />
                        <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 'bold' }} width={120} />
                        <Tooltip />
                        <Bar dataKey="applications" fill="#1a6b87" radius={[0, 2, 2, 0]} barSize={20} />
                        <Bar dataKey="hires" fill="#2da8c0" radius={[0, 2, 2, 0]} barSize={20} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">Applications & Hires</div>
                </div>
              </div>

              {/* Bottom Row */}
              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-900">Remarketing & Retargeting Insights</h3>
                  <span className="text-xs font-bold text-slate-400">Last 30 days</span>
                </div>
                <div className="grid grid-cols-12 gap-8">
                  <div className="col-span-5 grid grid-cols-1 gap-4">
                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Candidates Retargeted:</p>
                      <p className="text-3xl font-black text-slate-900">450</p>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Return Visits to Career Site:</p>
                      <p className="text-3xl font-black text-slate-900">180</p>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Applications from Remarketing Campaigns:</p>
                      <p className="text-3xl font-black text-slate-900">25</p>
                    </div>
                  </div>
                  <div className="col-span-7 h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={REMARKETING_DATA}>
                        <defs>
                          <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#2da8c0" stopOpacity={0.1}/>
                            <stop offset="95%" stopColor="#2da8c0" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <Tooltip />
                        <Area type="monotone" dataKey="value" stroke="#2da8c0" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                        <Area type="monotone" dataKey="value" stroke="#1a6b87" strokeWidth={1} fill="none" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Insights Sidebar */}
            <div className="col-span-3 space-y-6">
              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-8 sticky top-8">
                <h3 className="font-bold text-slate-900 text-lg">AI Campaign Insights</h3>
                <div className="space-y-6">
                  {AI_INSIGHTS.map((insight) => (
                    <AIInsightCard key={insight.id} insight={insight} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CampaignKPICard: React.FC<{ kpi: any }> = ({ kpi }) => {
  const IconMap: Record<string, any> = {
    Megaphone, Mail, TrendingUp, MousePointer2, MessageCircle
  };
  const Icon = IconMap[kpi.icon] || Megaphone;

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
      <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
        <Icon size={24} />
      </div>
      <div className="flex flex-col">
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{kpi.label}</span>
        <span className="text-2xl font-black text-slate-900">{kpi.value}</span>
      </div>
    </div>
  );
};

const AIInsightCard: React.FC<{ insight: any }> = ({ insight }) => {
  const IconMap: Record<string, any> = {
    trophy: Trophy,
    lightbulb: Lightbulb,
    clock: Clock
  };
  const Icon = IconMap[insight.icon] || Sparkles;
  
  const colors = {
    success: 'bg-red-50 text-red-600 border-red-100', // Matches the image's soft red for trophy
    warning: 'bg-orange-50 text-orange-600 border-orange-100',
    info: 'bg-blue-50 text-blue-600 border-blue-100'
  };

  return (
    <div className="p-5 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex items-start gap-4">
      <div className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center ${colors[insight.type as keyof typeof colors] || 'bg-slate-50 text-slate-600'}`}>
        <Icon size={20} />
      </div>
      <p className="text-xs font-bold text-slate-700 leading-relaxed">{insight.text}</p>
    </div>
  );
};

const FunnelChart = () => {
  const stages = [
    { label: 'Emails Sent', value: '85%', color: 'bg-[#1a6b87]' },
    { label: 'Emails Opened', value: '60%', color: 'bg-[#2389a3]' },
    { label: 'Links Clicked', value: '45%', color: 'bg-[#2da8c0]' },
    { label: 'Career Page Visits', value: '45%', color: 'bg-[#37c7dd]' },
    { label: 'Applications Started', value: '30%', color: 'bg-[#41e6fa]' },
    { label: 'Applications Submitted', value: '30%', color: 'bg-[#b6eff7]' },
  ];

  return (
    <div className="flex items-center justify-between gap-2 py-8">
      {stages.map((stage, idx) => (
        <React.Fragment key={idx}>
          <div className="flex-1 flex flex-col items-center gap-4">
            <span className="text-[10px] font-bold text-slate-900 uppercase tracking-widest">{stage.label}</span>
            <div className="relative w-full h-32 flex items-center justify-center">
              {/* Funnel Shape */}
              <div 
                className={`w-full h-full ${stage.color} flex items-center justify-center text-white font-black text-xl`}
                style={{
                  clipPath: 'polygon(0% 0%, 100% 0%, 80% 100%, 20% 100%)',
                  transform: `scaleY(${1 - idx * 0.05})`
                }}
              >
                {stage.value}
              </div>
              {/* Drop-off Arrow */}
              {idx < stages.length - 1 && (
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-red-500 flex flex-col items-center">
                   <ChevronDown size={16} className="animate-bounce" />
                </div>
              )}
            </div>
          </div>
          {idx < stages.length - 1 && (
            <div className="flex items-center justify-center text-slate-300 pt-10">
              <ArrowRight size={24} />
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

const AiAssistantView: React.FC<{
  onPoolCreated?: (pool: any) => void;
  onLaunchCampaignForPool?: (poolName: string) => void;
}> = ({ onPoolCreated, onLaunchCampaignForPool }) => {
  // ── State ──────────────────────────────────────────────────
  const [prompt, setPrompt] = React.useState(
    'Create a software engineer talent pool in Abu Dhabi with 10+ years experience'
  );
  const [step, setStep] = React.useState<
    'idle' | 'parsed' | 'results' | 'campaign' | 'sent'
  >('idle');
  const [isProcessing, setIsProcessing] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [statusMsg, setStatusMsg] = React.useState('');

  // Filters (editable by user)
  const [filters, setFilters] = React.useState<{
    location: string;
    minExperience: number;
    skills: string[];
    poolName: string;
  }>({ location: '', minExperience: 0, skills: [], poolName: '' });

  // New skill input
  const [newSkill, setNewSkill] = React.useState('');

  // Matched candidates
  const [allMatches, setAllMatches] = React.useState<any[]>([]);

  // Selected candidates (user can deselect)
  const [selectedIds, setSelectedIds] = React.useState<Set<string>>(new Set());

  // Campaign
  const [campaign, setCampaign] = React.useState<{
    subject: string; body: string; scheduledAt: string;
  } | null>(null);
  const [isLaunching, setIsLaunching] = React.useState(false);

  // Edit filters panel
  const [showEditFilters, setShowEditFilters] = React.useState(false);

  // Validation
  const [promptError, setPromptError] = React.useState('');
  const [sidebarError, setSidebarError] = React.useState('');
  const [campaignError, setCampaignError] = React.useState('');

  // Summary mode
  const [showSummary, setShowSummary] = React.useState(false);
  const [summaryData, setSummaryData] = React.useState<{
    byLocation: Array<{ location: string; count: number; roles: string[] }>;
    byRole: Array<{ role: string; count: number; locations: string[] }>;
    total: number;
  } | null>(null);

  // Campaign preview drawer
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [selectedCampaign, setSelectedCampaign] = React.useState<{
    id: string;
    poolName: string;
    subject: string;
    audienceCount: number;
    location: string;
    sentAt: string;
    status: string;
  } | null>(null);

  // Campaign history
  const [campaignHistory, setCampaignHistory] = React.useState<Array<{
    id: string;
    poolName: string;
    subject: string;
    audienceCount: number;
    location: string;
    sentAt: string;
    status: 'Sent' | 'Draft' | 'Scheduled';
  }>>([
    {
      id: 'h1',
      poolName: 'Software Engineers – Abu Dhabi',
      subject: 'Exciting Software Engineering Opportunities in Abu Dhabi',
      audienceCount: 23,
      location: 'Abu Dhabi',
      sentAt: '2 days ago',
      status: 'Sent'
    },
    {
      id: 'h2',
      poolName: 'Cloud Architects – UAE',
      subject: 'Cloud Architecture Roles – Top UAE Opportunities',
      audienceCount: 8,
      location: 'Dubai',
      sentAt: '5 days ago',
      status: 'Sent'
    },
    {
      id: 'h3',
      poolName: 'Business Analysts – Dubai',
      subject: 'Senior BA Roles Available in Dubai',
      audienceCount: 12,
      location: 'Dubai',
      sentAt: '1 week ago',
      status: 'Scheduled'
    },
  ]);

  const resultsRef = React.useRef<HTMLDivElement>(null);
  const campaignRef = React.useRef<HTMLDivElement>(null);
  const summaryRef = React.useRef<HTMLDivElement>(null);

  // Auto-hide validation errors after 3 seconds
  React.useEffect(() => {
    if (promptError) { const t = setTimeout(() => setPromptError(''), 3000); return () => clearTimeout(t); }
  }, [promptError]);
  React.useEffect(() => {
    if (sidebarError) { const t = setTimeout(() => setSidebarError(''), 3000); return () => clearTimeout(t); }
  }, [sidebarError]);
  React.useEffect(() => {
    if (campaignError) { const t = setTimeout(() => setCampaignError(''), 3000); return () => clearTimeout(t); }
  }, [campaignError]);

  // Selected candidates list
  const selectedCandidates = allMatches.filter((c: any) => selectedIds.has(c.id));
  const avgMatch = selectedCandidates.length > 0
    ? Math.round(selectedCandidates.slice(0, 5).reduce((a: number, c: any) => a + c.matchScore, 0) / Math.min(5, selectedCandidates.length))
    : 0;

  // ── Progress animator ──────────────────────────────────────
  const animateTo = (target: number, ms: number) =>
    new Promise<void>(resolve => {
      let current = 0;
      const timer = setInterval(() => {
        current += 5;
        setProgress(Math.min(target, current));
        if (current >= target) { clearInterval(timer); resolve(); }
      }, ms / (target / 5));
    });

  // ── Reset when prompt edited ───────────────────────────────
  const handlePromptChange = (val: string) => {
    setPrompt(val);
    if (step !== 'idle') {
      setStep('idle');
      setAllMatches([]);
      setSelectedIds(new Set());
      setCampaign(null);
      setProgress(0);
    }
  };

  // ── Summary query detector ─────────────────────────────────
  const isSummaryQuery = (text: string): boolean => {
    const lower = text.toLowerCase();
    const summaryKeywords = [
      'how many', 'summary', 'breakdown',
      'count', 'total', 'available',
      'by location', 'by role', 'by skill',
      'show me all', 'what candidates',
      'overview', 'statistics', 'stats',
      'how much', 'tell me about',
    ];
    return summaryKeywords.some(kw => lower.includes(kw));
  };

  // ── Role category helper ────────────────────────────────────
  const getRoleCategory = (title: string): string => {
    const t = title.toLowerCase();
    if (t.includes('project manager') || t.includes('programme manager') || t.includes('project director'))
      return 'Project Manager';
    if (t.includes('business analyst') || t.includes('business process'))
      return 'Business Analyst';
    if (t.includes('cloud') || t.includes('devops') || t.includes('platform') || t.includes('infrastructure'))
      return 'Cloud / DevOps';
    if (t.includes('data') || t.includes('machine learning') || t.includes('ml'))
      return 'Data & Analytics';
    if (t.includes('architect'))
      return 'Architect';
    if (t.includes('manager') && t.includes('software'))
      return 'Engineering Manager';
    if (t.includes('software') || t.includes('developer') || t.includes('engineer'))
      return 'Software Engineer';
    if (t.includes('manager'))
      return 'Manager';
    return 'Other';
  };

  // ── Summary generator ──────────────────────────────────────
  const generateSummary = () => {
    const locMap: Record<string, { count: number; roles: Set<string> }> = {};
    CANDIDATES.forEach(c => {
      if (!locMap[c.location]) locMap[c.location] = { count: 0, roles: new Set() };
      locMap[c.location].count++;
      locMap[c.location].roles.add(getRoleCategory(c.currentRole));
    });
    const byLocation = Object.entries(locMap)
      .map(([location, data]) => ({ location, count: data.count, roles: Array.from(data.roles) }))
      .sort((a, b) => b.count - a.count);

    const roleMap: Record<string, { count: number; locations: Set<string> }> = {};
    CANDIDATES.forEach(c => {
      const role = getRoleCategory(c.currentRole);
      if (!roleMap[role]) roleMap[role] = { count: 0, locations: new Set() };
      roleMap[role].count++;
      roleMap[role].locations.add(c.location);
    });
    const byRole = Object.entries(roleMap)
      .map(([role, data]) => ({ role, count: data.count, locations: Array.from(data.locations) }))
      .sort((a, b) => b.count - a.count);

    setSummaryData({ byLocation, byRole, total: CANDIDATES.length });
    setShowSummary(true);
    setTimeout(() => {
      summaryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 200);
  };

  // ── MAIN: Parse + Filter ───────────────────────────────────
  const handleCreate = async () => {
    if (isProcessing) return;
    if (isSummaryQuery(prompt)) {
      generateSummary();
      return;
    }
    // Validation A
    if (!prompt || prompt.trim().length < 10) {
      setPromptError('Please enter a prompt to create a pool');
      return;
    }
    setPromptError('');
    setIsProcessing(true);
    setProgress(0);

    // Step 1: Parse (skip if filters already set by Edit Filters panel)
    setStatusMsg('Parsing your prompt...');
    await animateTo(35, 600);
    const useExisting = filters.poolName !== '';
    const activeFilters = useExisting ? {
      location: filters.location || undefined,
      minExperience: filters.minExperience || undefined,
      skills: filters.skills.length > 0 ? filters.skills : undefined,
      poolName: filters.poolName,
    } : (() => {
      const parsed = parsePrompt(prompt);
      setFilters({
        location: parsed.location || '',
        minExperience: parsed.minExperience || 0,
        skills: parsed.skills || [],
        poolName: parsed.poolName || 'Talent Pool',
      });
      return parsed;
    })();

    // Step 2: Filter
    setStatusMsg('Scanning candidates in database...');
    await animateTo(70, 700);
    await new Promise(r => setTimeout(r, 300));
    const matched = filterCandidates(activeFilters);
    setAllMatches(matched);
    const allIds = new Set(matched.map((c: any) => c.id));
    setSelectedIds(allIds);

    // Step 3: Done
    await animateTo(100, 400);
    setStatusMsg(`Found ${matched.length} candidates`);
    setStep('results');
    setIsProcessing(false);
    if (onPoolCreated) {
      onPoolCreated({
        name: activeFilters.poolName || 'Talent Pool',
        candidateCount: matched.length,
        filters: activeFilters,
      });
    }

    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 300);
  };

  // ── Re-filter when filters change ─────────────────────────
  const handleRefilter = () => {
    const matched = filterCandidates({
      location: filters.location || undefined,
      minExperience: filters.minExperience || undefined,
      skills: filters.skills.length > 0 ? filters.skills : undefined,
      poolName: filters.poolName,
    });
    setAllMatches(matched);
    const allIds = new Set(matched.map((c: any) => c.id));
    setSelectedIds(allIds);
  };

  // ── Toggle candidate selection ─────────────────────────────
  const toggleCandidate = (id: string) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // ── Select / deselect all ──────────────────────────────────
  const toggleAll = () => {
    if (selectedIds.size === allMatches.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(allMatches.map((c: any) => c.id)));
    }
  };

  // ── Add / remove skill filter ──────────────────────────────
  const addSkill = () => {
    if (newSkill.trim() && !filters.skills.includes(newSkill.trim())) {
      setFilters(f => ({ ...f, skills: [...f.skills, newSkill.trim()] }));
      setNewSkill('');
    }
  };
  const removeSkill = (skill: string) => {
    setFilters(f => ({ ...f, skills: f.skills.filter(s => s !== skill) }));
  };

  // ── Launch Campaign ────────────────────────────────────────
  const handleLaunchCampaign = async () => {
    if (isLaunching || step === 'sent') return;
    // Validation B
    if (step === 'idle') {
      setSidebarError('Please create a talent pool first before launching a campaign');
      return;
    }
    if (selectedCandidates.length === 0) {
      setSidebarError('Please select at least one candidate');
      return;
    }
    setSidebarError('');
    setIsLaunching(true);
    setStep('campaign');

    await new Promise(r => setTimeout(r, 1200));
    const msg = generateCampaignMessage(filters.poolName, {
      location: filters.location || undefined,
      minExperience: filters.minExperience || undefined,
      skills: filters.skills.length > 0 ? filters.skills : undefined,
      poolName: filters.poolName,
    }, selectedCandidates.length);
    setCampaign({ subject: msg.subject, body: msg.message, scheduledAt: msg.scheduledAt });
    setIsLaunching(false);

    setTimeout(() => {
      campaignRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 200);
  };

  // ── Send Campaign ──────────────────────────────────────────
  const handleSend = async () => {
    // Validation C
    if (!campaign?.subject?.trim()) {
      setCampaignError('Please add a subject line');
      return;
    }
    if (!campaign?.body?.trim()) {
      setCampaignError('Please add an email body');
      return;
    }
    setCampaignError('');
    setIsLaunching(true);
    await new Promise(r => setTimeout(r, 1000));
    // Add to campaign history
    setCampaignHistory(prev => [{
      id: `camp-${Date.now()}`,
      poolName: filters.poolName,
      subject: campaign.subject,
      audienceCount: selectedCandidates.length,
      location: filters.location || 'UAE',
      sentAt: 'Just now',
      status: 'Sent' as const,
    }, ...prev]);
    setStep('sent');
    setIsLaunching(false);
  };

  // ─────────────────────────────────────────────────────────────
  return (
    <div className="flex-1 flex flex-col lg:flex-row overflow-hidden bg-[#f8fafc]">
      <div className="flex-1 flex flex-col min-w-0">

        {/* Header */}
        <header className="h-auto min-h-[5rem] bg-white border-b border-slate-200 px-4 md:px-8 py-3 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <h1 className="text-lg md:text-2xl font-bold text-slate-800 whitespace-nowrap">AI Recruitment Assistant</h1>
          <div className="flex items-center gap-3 md:gap-6 flex-1 justify-end min-w-0">
            <div className="relative w-full max-w-[450px] hidden sm:block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input type="text" placeholder="Global Search"
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
            </div>
            <div className="flex items-center gap-4">
              <div className="relative p-2 hover:bg-slate-100 rounded-full cursor-pointer transition-colors">
                <Bell size={24} className="text-slate-600" />
                <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              </div>
              <div className="w-10 h-10 rounded-full border-2 border-slate-200 bg-slate-200 flex items-center justify-center">
                <User size={24} className="text-slate-500" />
              </div>
            </div>
          </div>
        </header>

        {/* Main */}
        <div className="flex-1 overflow-auto min-h-0 p-4 sm:p-6 md:p-10 pb-8 sm:pb-12 md:pb-24 flex flex-col items-center gap-8 min-w-0">

          {/* ── PROMPT CARD ──────────────────────────────── */}
          <div className="w-full max-w-4xl bg-white rounded-3xl md:rounded-[40px] border border-slate-100 shadow-2xl p-4 sm:p-6 md:p-10 flex flex-col gap-6 md:gap-8">

            {/* Prompt input */}
            <div className="space-y-3">
              <label className="text-xs sm:text-sm font-bold text-slate-400 ml-2 sm:ml-4 uppercase tracking-widest">
                Natural Language Prompt
              </label>
              <div className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 md:p-5 bg-white border-2 border-blue-100 rounded-2xl md:rounded-[28px] shadow-sm focus-within:border-blue-400 transition-all">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-50 rounded-xl sm:rounded-2xl flex items-center justify-center text-blue-600 shrink-0">
                  <Brain size={24} className="sm:hidden" /><Brain size={28} className="hidden sm:block" />
                </div>
                <textarea
                  value={prompt}
                  onChange={e => handlePromptChange(e.target.value)}
                  rows={2}
                  className="flex-1 text-sm sm:text-lg font-medium text-slate-800 italic bg-transparent resize-none focus:outline-none pt-1"
                  placeholder='"Create a pool of project managers in Sharjah with 8+ years experience"'
                />
              </div>
              {promptError && <p className="text-red-500 text-xs font-medium mt-1 ml-2">{promptError}</p>}

              {/* Quick prompts */}
              <div className="flex flex-wrap gap-2 ml-2">
                <span className="text-xs text-slate-400 self-center">Try:</span>
                {[
                  'Create a pool of project managers in Sharjah with 8+ years experience',
                  'Software engineers Abu Dhabi 10+ years',
                  'Business analysts Dubai 5+ years',
                  'Cloud architects UAE 8+ years',
                ].map(s => (
                  <button key={s} onClick={() => handlePromptChange(s)}
                    className="px-3 py-1 bg-slate-100 hover:bg-blue-50 hover:text-blue-600 text-slate-500 text-xs font-medium rounded-full transition-all truncate max-w-[260px]">
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Config Preview */}
            <div className="bg-[#f8fafc] border border-slate-100 rounded-2xl md:rounded-[28px] p-4 sm:p-6 md:p-7 space-y-4 md:space-y-5">
              <h3 className="text-xs sm:text-sm font-bold text-slate-500 uppercase tracking-widest text-center">
                AI-Generated Configuration Preview
              </h3>

              {/* Pills */}
              <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
                {(filters.poolName ? [
                  { label: 'Location',   value: filters.location || '—' },
                  { label: 'Experience', value: filters.minExperience ? `${filters.minExperience}+ years` : 'Any' },
                  { label: 'Skills',     value: filters.skills.slice(0, 2).join(', ') || '—' },
                  { label: 'Pool Name',  value: filters.poolName },
                  ...(allMatches.length > 0 ? [{ label: 'Est. Matches', value: `${allMatches.length} candidates` }] : []),
                ] : [
                  { label: 'Location',   value: 'Abu Dhabi' },
                  { label: 'Experience', value: '10+ years' },
                  { label: 'Skills',     value: 'Software Engineering' },
                ]).map((p, i) => (
                  <div key={i} className="flex items-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-4 sm:py-2.5 bg-white border border-slate-200 rounded-xl sm:rounded-2xl shadow-sm text-xs sm:text-sm">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-slate-300 rounded-full"></div>
                    <span className="font-bold text-slate-400">{p.label}:</span>
                    <span className="font-bold text-slate-800">{p.value}</span>
                  </div>
                ))}
              </div>

              {/* Edit Filters Panel */}
              {showEditFilters && (
                <div className="w-full mt-4 p-4 sm:p-5 bg-white border border-slate-200 rounded-2xl space-y-4 transition-all">
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Edit Filters</p>

                  {/* Pool Name */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3">
                    <label className="text-xs font-bold text-slate-400 w-24 shrink-0">Pool Name</label>
                    <input
                      value={filters.poolName}
                      onChange={e => setFilters(f => ({ ...f, poolName: e.target.value }))}
                      className="flex-1 w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                    />
                  </div>

                  {/* Location */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3">
                    <label className="text-xs font-bold text-slate-400 w-24 shrink-0">Location</label>
                    <input
                      value={filters.location}
                      onChange={e => setFilters(f => ({ ...f, location: e.target.value }))}
                      className="flex-1 w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                      placeholder="e.g. Abu Dhabi, Dubai, New York"
                    />
                  </div>

                  {/* Min Experience */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3">
                    <label className="text-xs font-bold text-slate-400 w-24 shrink-0">Min Exp.</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min="0"
                        max="30"
                        value={filters.minExperience}
                        onChange={e => setFilters(f => ({ ...f, minExperience: parseInt(e.target.value) || 0 }))}
                        className="w-16 px-3 py-2 border border-slate-200 rounded-xl text-sm text-center focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                      />
                      <span className="text-sm text-slate-500">+ years</span>
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="flex flex-col sm:flex-row items-start gap-2 sm:gap-3">
                    <label className="text-xs font-bold text-slate-400 w-24 pt-2 shrink-0">Skills</label>
                    <div className="flex-1 space-y-2">
                      <div className="flex flex-wrap gap-2">
                        {filters.skills.map(skill => (
                          <div key={skill} className="flex items-center gap-1 px-3 py-1.5 bg-teal-50 border border-teal-200 rounded-xl text-xs font-bold text-teal-700">
                            {skill}
                            <button
                              onClick={() => setFilters(f => ({ ...f, skills: f.skills.filter(s => s !== skill) }))}
                              className="text-teal-400 hover:text-red-500 font-bold ml-1">x</button>
                          </div>
                        ))}
                        <div className="flex items-center gap-1">
                          <input
                            value={newSkill}
                            onChange={e => setNewSkill(e.target.value)}
                            onKeyDown={e => {
                              if (e.key === 'Enter' && newSkill.trim()) {
                                setFilters(f => ({ ...f, skills: [...f.skills, newSkill.trim()] }));
                                setNewSkill('');
                              }
                            }}
                            placeholder="+ Add skill"
                            className="px-3 py-1.5 border border-dashed border-slate-300 rounded-xl text-xs focus:outline-none focus:border-teal-400 w-28"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Apply + Cancel buttons */}
                  <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-100">
                    <button
                      onClick={() => {
                        setShowEditFilters(false);
                        setStep('idle');
                        setCampaign(null);
                        setAllMatches([]);
                        setSelectedIds(new Set());
                        setProgress(0);
                      }}
                      className="px-6 py-2.5 bg-[#0d9488] text-white text-xs font-bold rounded-xl hover:bg-teal-700 transition-all flex items-center gap-2">
                      Apply Filters
                    </button>
                    <button
                      onClick={() => setShowEditFilters(false)}
                      className="px-6 py-2.5 border border-slate-200 text-slate-600 text-xs font-bold rounded-xl hover:bg-slate-50 transition-all">
                      Cancel
                    </button>
                    <span className="text-[10px] text-slate-400 italic ml-2">
                      Changes will re-run the candidate search
                    </span>
                  </div>
                </div>
              )}

              {/* Badge + confidence */}
              {step !== 'idle' && (
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-2 gap-2">
                  <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-200 rounded-full">
                    <CheckCircle size={12} className="text-emerald-500" />
                    <span className="text-[10px] sm:text-xs font-bold text-emerald-600">Intent Recognised</span>
                  </div>
                  {avgMatch > 0 && (
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] sm:text-xs font-bold text-teal-600">
                        Match Confidence: {avgMatch}%
                      </span>
                      <div className="w-16 sm:w-24 h-1.5 bg-slate-100 rounded-full">
                        <div className="h-full bg-teal-500 rounded-full transition-all"
                          style={{ width: `${avgMatch}%` }}></div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Progress bar */}
              {isProcessing && (
                <div className="space-y-2">
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-teal-500 rounded-full transition-all duration-200"
                      style={{ width: `${progress}%` }}></div>
                  </div>
                  <p className="text-xs text-slate-400 text-center">{statusMsg}</p>
                </div>
              )}
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 justify-center">
              <button
                onClick={step === 'idle' || step === 'parsed' ? handleCreate : undefined}
                disabled={isProcessing}
                className={`w-full sm:w-auto px-6 sm:px-10 py-3 sm:py-4 text-sm sm:text-base font-bold rounded-2xl sm:rounded-[20px] shadow-xl transition-all flex items-center justify-center gap-2 ${
                  isProcessing       ? 'bg-slate-100 text-slate-400 cursor-not-allowed' :
                  step === 'results' || step === 'campaign' || step === 'sent'
                    ? 'bg-emerald-500 text-white cursor-default'
                    : 'bg-[#2563EB] text-white hover:bg-blue-700'
                }`}
              >
                {(step === 'results' || step === 'campaign' || step === 'sent') && <Check size={18} />}
                {isProcessing ? statusMsg :
                  (step === 'results' || step === 'campaign' || step === 'sent')
                    ? `Pool Created (${allMatches.length} candidates)`
                    : 'Create Talent Pool'}
              </button>
              <button
                onClick={() => setShowEditFilters(!showEditFilters)}
                className={`w-full sm:w-auto px-6 sm:px-10 py-3 sm:py-4 text-sm sm:text-base font-bold rounded-2xl sm:rounded-[20px] transition-all ${
                  showEditFilters
                    ? 'border-2 border-slate-300 text-slate-500 bg-slate-50'
                    : 'border-2 border-[#0d9488] text-[#0d9488] hover:bg-teal-50'
                }`}>
                {showEditFilters ? 'Close Editor' : 'Edit Filters'}
              </button>
            </div>
          </div>


          {/* ── SUMMARY CARD ─────────────────────────────── */}
          {showSummary && summaryData && (
            <div
              ref={summaryRef}
              className="w-full max-w-5xl bg-white rounded-[32px] border border-slate-200 shadow-xl animate-in slide-in-from-bottom-4 fade-in duration-500"
              style={{ marginBottom: '2rem' }}
            >
              {/* Header */}
              <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
                    <Sparkles size={22} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">Candidate Database Summary</h2>
                    <p className="text-xs text-slate-400 mt-0.5">{summaryData.total} total candidates across all locations and roles</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowSummary(false)}
                  className="px-4 py-2 border border-slate-200 text-slate-500 text-xs font-bold rounded-xl hover:bg-slate-50 transition-all">
                  ✕ Close
                </button>
              </div>

              {/* Two column grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0', padding: '0' }}>

                {/* LEFT — By Location */}
                <div style={{ padding: '24px 32px', borderRight: '1px solid #f1f5f9' }}>
                  <p style={{ fontSize: '11px', fontWeight: '600', color: '#94a3b8', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    📍 By Location
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {summaryData.byLocation.map((item, i) => (
                      <div
                        key={i}
                        onClick={() => { setPrompt(`Create a talent pool in ${item.location}`); setShowSummary(false); }}
                        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', background: '#f8fafc', borderRadius: '12px', cursor: 'pointer', border: '1px solid transparent', transition: 'all 0.15s' }}
                        onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.background = '#f0fdfa'; (e.currentTarget as HTMLDivElement).style.borderColor = '#99f6e4'; }}
                        onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.background = '#f8fafc'; (e.currentTarget as HTMLDivElement).style.borderColor = 'transparent'; }}
                      >
                        <div>
                          <p style={{ fontSize: '14px', fontWeight: '600', color: '#1e293b', margin: 0 }}>{item.location}</p>
                          <p style={{ fontSize: '11px', color: '#94a3b8', margin: '2px 0 0' }}>
                            {item.roles.slice(0, 3).join(' · ')}{item.roles.length > 3 && ` +${item.roles.length - 3} more`}
                          </p>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span style={{ fontSize: '22px', fontWeight: '700', color: '#0d9488' }}>{item.count}</span>
                          <span style={{ fontSize: '11px', color: '#94a3b8' }}>candidates</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* RIGHT — By Role */}
                <div style={{ padding: '24px 32px' }}>
                  <p style={{ fontSize: '11px', fontWeight: '600', color: '#94a3b8', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    💼 By Role
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {summaryData.byRole.map((item, i) => (
                      <div
                        key={i}
                        onClick={() => { setPrompt(`Create a ${item.role} talent pool`); setShowSummary(false); }}
                        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', background: '#f8fafc', borderRadius: '12px', cursor: 'pointer', border: '1px solid transparent', transition: 'all 0.15s' }}
                        onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.background = '#eff6ff'; (e.currentTarget as HTMLDivElement).style.borderColor = '#bfdbfe'; }}
                        onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.background = '#f8fafc'; (e.currentTarget as HTMLDivElement).style.borderColor = 'transparent'; }}
                      >
                        <div>
                          <p style={{ fontSize: '14px', fontWeight: '600', color: '#1e293b', margin: 0 }}>{item.role}</p>
                          <p style={{ fontSize: '11px', color: '#94a3b8', margin: '2px 0 0' }}>
                            {item.locations.slice(0, 3).join(' · ')}{item.locations.length > 3 && ` +${item.locations.length - 3} more`}
                          </p>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span style={{ fontSize: '22px', fontWeight: '700', color: '#2563eb' }}>{item.count}</span>
                          <span style={{ fontSize: '11px', color: '#94a3b8' }}>candidates</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div style={{ padding: '14px 32px', borderTop: '1px solid #f1f5f9', background: '#fafafa', borderRadius: '0 0 32px 32px' }}>
                <p style={{ fontSize: '11px', color: '#94a3b8', fontStyle: 'italic', margin: 0 }}>
                  💡 Click any row to auto-fill the prompt and create a pool for that location or role
                </p>
              </div>
            </div>
          )}

          {/* ── RESULTS CARD ─────────────────────────────── */}
          {(step === 'results' || step === 'campaign' || step === 'sent') && (
            <div ref={resultsRef}
              className="w-full max-w-4xl bg-white rounded-2xl md:rounded-[40px] border border-slate-100 shadow-2xl">

              {/* Pool header */}
              <div className="p-4 sm:p-6 md:p-7 border-b border-slate-50 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-emerald-50 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0">
                    <CheckCircle size={24} className="text-emerald-500 sm:hidden" />
                    <CheckCircle size={28} className="text-emerald-500 hidden sm:block" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                      <h2 className="text-lg sm:text-xl font-bold text-slate-900">{filters.poolName}</h2>
                      <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 text-[10px] font-bold rounded-full flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>Active
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {selectedCandidates.length} of {allMatches.length} candidates selected
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {step !== 'sent' && (
                    <button onClick={handleLaunchCampaign} disabled={isLaunching || selectedCandidates.length === 0}
                      className={`px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-bold rounded-xl transition-all ${
                        isLaunching ? 'bg-slate-100 text-slate-400' :
                        step === 'campaign' ? 'bg-emerald-500 text-white' :
                        'bg-[#0d9488] text-white hover:bg-teal-700 shadow-md'
                      }`}>
                      {isLaunching ? 'Generating...' :
                       step === 'campaign' ? 'Campaign Ready' :
                       `Launch Campaign (${selectedCandidates.length})`}
                    </button>
                  )}
                  <button className="px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm border-2 border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50">Export</button>
                  <button className="px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm border-2 border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50">Add to Pipeline</button>
                </div>
              </div>

              {/* ── EDITABLE FILTERS ──────────────────────── */}
              <div className="px-4 sm:px-6 md:px-7 py-3 sm:py-4 bg-slate-50/60 border-b border-slate-100">
                <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
                  <span className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-widest">Filters:</span>

                  {/* Location */}
                  <div className="flex items-center gap-1 px-2 sm:px-3 py-1.5 bg-white border border-slate-200 rounded-xl">
                    <span className="text-[10px] sm:text-xs text-slate-400 font-bold">Location:</span>
                    <input
                      value={filters.location}
                      onChange={e => setFilters(f => ({ ...f, location: e.target.value }))}
                      onBlur={handleRefilter}
                      className="text-[10px] sm:text-xs font-bold text-slate-700 bg-transparent focus:outline-none w-20 sm:w-24"
                    />
                  </div>

                  {/* Experience */}
                  <div className="flex items-center gap-1 px-2 sm:px-3 py-1.5 bg-white border border-slate-200 rounded-xl">
                    <span className="text-[10px] sm:text-xs text-slate-400 font-bold">Exp:</span>
                    <input
                      type="number"
                      value={filters.minExperience}
                      onChange={e => setFilters(f => ({ ...f, minExperience: parseInt(e.target.value) || 0 }))}
                      onBlur={handleRefilter}
                      className="text-[10px] sm:text-xs font-bold text-slate-700 bg-transparent focus:outline-none w-8"
                    />
                    <span className="text-[10px] sm:text-xs text-slate-400">+ yrs</span>
                  </div>

                  {/* Skills */}
                  {filters.skills.map(skill => (
                    <div key={skill} className="flex items-center gap-1 px-2 sm:px-3 py-1.5 bg-teal-50 border border-teal-100 rounded-xl">
                      <span className="text-[10px] sm:text-xs font-bold text-teal-700">{skill}</span>
                      <button onClick={() => { removeSkill(skill); handleRefilter(); }}
                        className="text-teal-400 hover:text-red-500 ml-1 font-bold text-xs">x</button>
                    </div>
                  ))}

                  {/* Add skill */}
                  <div className="flex items-center gap-1">
                    <input
                      value={newSkill}
                      onChange={e => setNewSkill(e.target.value)}
                      onKeyDown={e => { if (e.key === 'Enter') { addSkill(); handleRefilter(); } }}
                      placeholder="+ Add skill"
                      className="text-[10px] sm:text-xs px-2 sm:px-3 py-1.5 border border-dashed border-slate-300 rounded-xl focus:outline-none focus:border-teal-400 w-20 sm:w-24"
                    />
                    <button onClick={() => { addSkill(); handleRefilter(); }}
                      className="text-[10px] sm:text-xs px-2 py-1.5 bg-teal-500 text-white rounded-xl hover:bg-teal-600">+</button>
                  </div>

                  {/* Match confidence */}
                  <div className="ml-auto px-2 sm:px-3 py-1.5 bg-teal-50 border border-teal-100 rounded-xl flex items-center gap-2">
                    <span className="text-[10px] sm:text-xs font-bold text-teal-600">Top Match: {allMatches[0]?.matchScore || 0}%</span>
                  </div>
                </div>
              </div>

              {/* ── CANDIDATE TABLE ──────────────────────── */}
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-slate-50/50">
                      <th className="px-4 sm:px-6 py-3">
                        <input type="checkbox"
                          checked={selectedIds.size === allMatches.length && allMatches.length > 0}
                          onChange={toggleAll}
                          className="w-4 h-4 accent-teal-500 cursor-pointer" />
                      </th>
                      {['Candidate','Title','Match','Skills','Location','Action'].map(h => (
                        <th key={h} className="px-3 sm:px-4 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {allMatches.slice(0, 10).map((c: any) => (
                      <tr key={c.id}
                        className={`transition-colors ${selectedIds.has(c.id) ? 'hover:bg-slate-50' : 'opacity-40 bg-slate-50/30'}`}>
                        <td className="px-4 sm:px-6 py-4">
                          <input type="checkbox"
                            checked={selectedIds.has(c.id)}
                            onChange={() => toggleCandidate(c.id)}
                            className="w-4 h-4 accent-teal-500 cursor-pointer" />
                        </td>
                        <td className="px-3 sm:px-4 py-4">
                          <div className="flex items-center gap-2 sm:gap-3">
                            <AiAvatar seed={`r-${c.name}`} name={c.name} className="w-8 h-8 sm:w-9 sm:h-9" />
                            <div>
                              <p className="font-bold text-slate-900 text-xs sm:text-sm">{c.name}</p>
                              <p className="text-[10px] text-slate-400">{c.source}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-3 sm:px-4 py-4 text-xs sm:text-sm text-slate-600 font-medium">{c.currentRole}</td>
                        <td className="px-3 sm:px-4 py-4">
                          <span className={`px-2 sm:px-2.5 py-1 text-white text-[10px] sm:text-xs font-bold rounded-lg ${
                            c.matchScore >= 90 ? 'bg-emerald-500' :
                            c.matchScore >= 80 ? 'bg-teal-500' : 'bg-blue-500'
                          }`}>{c.matchScore}%</span>
                        </td>
                        <td className="px-3 sm:px-4 py-4">
                          <div className="flex gap-1 flex-wrap max-w-[140px] sm:max-w-[160px]">
                            {c.skills.slice(0, 2).map((s: string) => (
                              <span key={s} className="px-1.5 sm:px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-bold rounded">{s}</span>
                            ))}
                          </div>
                        </td>
                        <td className="px-3 sm:px-4 py-4 text-xs sm:text-sm text-slate-500">{c.location}</td>
                        <td className="px-3 sm:px-4 py-4">
                          <button className="text-teal-600 font-bold text-[10px] sm:text-xs flex items-center gap-1 hover:gap-2 transition-all whitespace-nowrap">
                            View <ArrowRight size={12} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {allMatches.length > 10 && (
                  <p className="px-6 py-3 text-center text-xs text-slate-400 border-t border-slate-50">
                    Showing top 10 of {allMatches.length} · {selectedCandidates.length} selected for campaign
                  </p>
                )}
              </div>

              {/* AI Suggestion Banner */}
              {step === 'results' && (
                <div className="p-4 sm:p-5 bg-amber-50/60 border-t border-amber-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-amber-100 rounded-xl flex items-center justify-center text-amber-600">
                      <Lightbulb size={18} />
                    </div>
                    <p className="text-xs sm:text-sm text-amber-900 font-medium">
                      <span className="font-bold">AI Suggestion:</span> Launch outreach to engage {selectedCandidates.length} selected candidates
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      if (onLaunchCampaignForPool && filters.poolName) {
                        onLaunchCampaignForPool(filters.poolName);
                      } else {
                        handleLaunchCampaign();
                      }
                    }}
                    className="px-4 sm:px-5 py-2 sm:py-2.5 bg-[#0d9488] text-white text-xs font-bold rounded-xl hover:bg-teal-700 transition-all whitespace-nowrap flex items-center gap-2">
                    Launch Campaign <ArrowRight size={14} />
                  </button>
                </div>
              )}
            </div>
          )}


          {/* ── CAMPAIGN CARD ─────────────────────────────── */}
          {(step === 'campaign' || step === 'sent') && campaign && (
            <div ref={campaignRef}
              className="w-full max-w-4xl bg-white rounded-2xl md:rounded-[40px] border border-slate-100 shadow-2xl">

              {/* Campaign header */}
              <div className="p-4 sm:p-6 md:p-7 border-b border-slate-50 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-50 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0">
                    <Megaphone size={20} className="text-blue-600 sm:hidden" />
                    <Megaphone size={24} className="text-blue-600 hidden sm:block" />
                  </div>
                  <div>
                    <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                      {step === 'sent' ? 'Campaign Sent!' : 'Campaign Ready'}
                      {step !== 'sent' && <span className="text-sm sm:text-base font-normal text-slate-400 ml-2">— Scheduled: {campaign.scheduledAt}</span>}
                    </h2>
                    {step === 'sent' ? (
                      <p className="text-xs sm:text-sm text-emerald-600 font-bold mt-0.5">
                        Email sent to {selectedCandidates.length} candidates · {campaign.scheduledAt}
                      </p>
                    ) : (
                      <p className="text-xs text-slate-400 mt-0.5">
                        Review and customise before sending to {selectedCandidates.length} candidates
                      </p>
                    )}
                  </div>
                </div>
                {step !== 'sent' && (
                  <div className="flex flex-wrap gap-2 sm:gap-3">
                    <button onClick={handleSend} disabled={isLaunching}
                      className={`px-4 sm:px-6 py-2 sm:py-3 text-xs sm:text-sm font-bold rounded-xl transition-all shadow-md ${
                        isLaunching ? 'bg-slate-100 text-slate-400' :
                        'bg-[#2563EB] text-white hover:bg-blue-700'
                      }`}>
                      {isLaunching ? 'Sending...' : `Send to ${selectedCandidates.length} Candidates`}
                    </button>
                    <button className="px-4 sm:px-6 py-2 sm:py-3 text-xs sm:text-sm border-2 border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50">
                      Save Draft
                    </button>
                  </div>
                )}
              </div>

              {/* Email template — editable */}
              <div className="p-4 sm:p-6 md:p-7 space-y-4 sm:space-y-5">
                {/* Subject */}
                <div className="space-y-2">
                  <label className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-widest">Subject Line</label>
                  <input
                    value={campaign.subject}
                    onChange={e => setCampaign(c => c ? { ...c, subject: e.target.value } : c)}
                    readOnly={step === 'sent'}
                    className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 border rounded-xl text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white ${
                      campaignError && !campaign.subject.trim() ? 'border-red-400' : 'border-slate-200'
                    }`}
                  />
                </div>

                {/* Body */}
                <div className="space-y-2">
                  <label className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-widest">Email Body</label>
                  <textarea
                    value={campaign.body}
                    onChange={e => setCampaign(c => c ? { ...c, body: e.target.value } : c)}
                    readOnly={step === 'sent'}
                    rows={10}
                    className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 border rounded-xl text-xs sm:text-sm text-slate-700 leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white font-mono resize-none ${
                      campaignError && !campaign.body.trim() ? 'border-red-400' : 'border-slate-200'
                    }`}
                  />
                </div>

                {campaignError && <p className="text-red-500 text-xs font-medium">{campaignError}</p>}

                {/* Personalization tags */}
                {step !== 'sent' && (
                  <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
                    <span className="text-[10px] sm:text-xs font-bold text-slate-400">Personalization tags:</span>
                    {['[First Name]','[Last Name]','[Current Role]','[Location]'].map(tag => (
                      <button key={tag}
                        onClick={() => setCampaign(c => c ? { ...c, body: c.body + ` ${tag}` } : c)}
                        className="px-2 sm:px-3 py-1 bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-blue-600 text-[10px] sm:text-xs font-mono rounded-lg transition-all">
                        {tag}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Audience summary */}
              <div className="px-4 sm:px-6 md:px-7 py-4 sm:py-5 bg-slate-50/50 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
                <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-[10px] sm:text-xs font-bold text-slate-500">
                  <span>Audience: <span className="text-slate-800">{selectedCandidates.length} candidates</span></span>
                  <span>Location: <span className="text-slate-800">{filters.location}</span></span>
                  <span>Schedule: <span className="text-slate-800">{campaign.scheduledAt}</span></span>
                  {step === 'sent' && <span className="text-emerald-600">Delivered</span>}
                </div>
                {step !== 'sent' && (
                  <button onClick={handleSend} disabled={isLaunching}
                    className="px-4 sm:px-6 py-2 sm:py-2.5 bg-[#2563EB] text-white font-bold rounded-xl text-xs sm:text-sm hover:bg-blue-700 transition-all flex items-center gap-2">
                    <Send size={14} />
                    {isLaunching ? 'Sending...' : `Send to ${selectedCandidates.length} Candidates`}
                  </button>
                )}
              </div>
            </div>
          )}

        </div>
      </div>

      {/* ── RIGHT SIDEBAR ─────────────────────────────────── */}
      <aside className="w-[380px] bg-white border-l border-slate-200 p-6 overflow-y-auto space-y-8 shrink-0">

        <h2 className="text-xl font-bold text-slate-800">AI Recommendations</h2>

        {/* ── SECTION 1 — POOL HEALTH SCORE ── */}
        {(() => {
          const score = allMatches.length > 0 ? avgMatch : 78;
          const breakdown = allMatches.length > 0
            ? [
                { label: 'Active',  color: 'bg-emerald-500', count: allMatches.filter((c:any) => c.engagementStatus === 'Active').length },
                { label: 'Engaged', color: 'bg-blue-500',    count: allMatches.filter((c:any) => c.engagementStatus === 'Engaged').length },
                { label: 'Warm',    color: 'bg-amber-400',   count: allMatches.filter((c:any) => c.engagementStatus === 'Warm').length },
                { label: 'Cold',    color: 'bg-slate-300',   count: allMatches.filter((c:any) => c.engagementStatus === 'Cold').length },
              ].filter(e => e.count > 0)
            : [
                { label: 'Active',  color: 'bg-emerald-500', count: 12 },
                { label: 'Engaged', color: 'bg-blue-500',    count: 8 },
                { label: 'Warm',    color: 'bg-amber-400',   count: 5 },
              ];
          return (
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Pool Health Score</h3>
              <div className="p-5 bg-white border border-slate-100 rounded-[24px] shadow-sm">
                <div className="flex items-center gap-5">
                  <div className="relative w-20 h-20 shrink-0">
                    <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                      <circle cx="18" cy="18" r="15" fill="none" stroke="#f1f5f9" strokeWidth="3"/>
                      <circle cx="18" cy="18" r="15" fill="none"
                        stroke={score >= 85 ? '#0d9488' : score >= 70 ? '#f59e0b' : '#ef4444'}
                        strokeWidth="3"
                        strokeDasharray={`${(score/100)*94}, 94`}
                        strokeLinecap="round"/>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-lg font-bold text-slate-900">{score}</span>
                      <span className="text-[9px] text-slate-400 font-medium">/100</span>
                    </div>
                  </div>
                  <div className="flex-1 space-y-2">
                    <p className={`text-sm font-bold ${score >= 85 ? 'text-teal-600' : score >= 70 ? 'text-amber-600' : 'text-red-500'}`}>
                      {score >= 85 ? '✦ Strong Pool' : score >= 70 ? '◈ Good Pool' : '◎ Needs Enrichment'}
                    </p>
                    <div className="space-y-1.5">
                      {breakdown.map((e, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${e.color}`}></div>
                          <span className="text-[11px] text-slate-500">{e.label}</span>
                          <span className="text-[11px] font-bold text-slate-700 ml-auto">{e.count}</span>
                        </div>
                      ))}
                    </div>
                    {allMatches.length === 0 && (
                      <p className="text-[10px] text-slate-400 italic">Create a pool to see live data</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

        {/* ── SECTION 2 — SUGGESTED CANDIDATES ── */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Suggested Candidates</h3>
          <p className="text-[10px] text-slate-400 italic">
            {allMatches.length > 0
              ? `${allMatches.length} matched · ${selectedCandidates.length} selected`
              : 'AI matched · based on your prompt'}
          </p>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {(allMatches.length > 0 ? allMatches.slice(0, 3) : [
              { name:'Ahmed Al Mansoori', currentRole:'Sr. Software Engineer', matchScore:96, skills:['Python','AWS'], id:'p1', engagementStatus:'Active' },
              { name:'Sara Khalid',       currentRole:'Full Stack Developer',  matchScore:91, skills:['React','Node.js'], id:'p2', engagementStatus:'Engaged' },
              { name:'James Okonkwo',     currentRole:'Cloud Architect',       matchScore:88, skills:['Azure','DevOps'], id:'p3', engagementStatus:'Warm' },
            ]).map((c: any, i: number) => (
              <div key={i} className="min-w-[160px] p-3 bg-white border border-slate-100 rounded-2xl shadow-sm flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <AiAvatar seed={`sb-${c.name}`} name={c.name} className="w-9 h-9" />
                  <span className={`px-2 py-0.5 text-white text-[10px] font-bold rounded-lg ${
                    (c.matchScore||88) >= 90 ? 'bg-emerald-500' : 'bg-teal-500'
                  }`}>{c.matchScore||88}%</span>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800 leading-tight">{c.name}</p>
                  <p className="text-[10px] text-slate-400">{c.currentRole}</p>
                </div>
                <div className="flex gap-1 flex-wrap">
                  {(c.skills||[]).slice(0,2).map((s:string) => (
                    <span key={s} className="px-1.5 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-bold rounded">{s}</span>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-1 border-t border-slate-50">
                  <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                    c.engagementStatus === 'Active'  ? 'bg-emerald-50 text-emerald-600' :
                    c.engagementStatus === 'Engaged' ? 'bg-blue-50 text-blue-600' :
                                                       'bg-amber-50 text-amber-600'
                  }`}>{c.engagementStatus || 'Warm'}</span>
                  <button className="text-teal-600 text-[10px] font-bold flex items-center gap-0.5">
                    View <ArrowRight size={10} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── SECTION 3 — AI QUICK ACTIONS ── */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">AI Quick Actions</h3>
          <div className="space-y-2">
            {[
              {
                icon: '➕',
                label: 'Add all to Pipeline',
                desc: allMatches.length > 0 ? `Move ${selectedCandidates.length} candidates to Lead stage` : 'Move matched candidates to Lead stage',
                color: 'hover:bg-teal-50 hover:border-teal-200',
                action: () => {
                  if (allMatches.length === 0) { alert('Create a talent pool first, then use this action.'); return; }
                  alert(`${selectedCandidates.length} candidates added to Pipeline as Lead stage!`);
                },
              },
              {
                icon: '🔔',
                label: 'Schedule Follow-up',
                desc: 'Set reminder in 3 days',
                color: 'hover:bg-blue-50 hover:border-blue-200',
                action: () => alert('Follow-up reminder set for 3 days from now!'),
              },
              {
                icon: '⬇️',
                label: 'Export Pool as CSV',
                desc: allMatches.length > 0 ? `Download ${selectedCandidates.length} candidate records` : 'Download candidate records',
                color: 'hover:bg-slate-100 hover:border-slate-300',
                action: () => {
                  if (allMatches.length === 0) { alert('Create a talent pool first, then export.'); return; }
                  const csv = [
                    'Name,Role,Location,Match,Engagement',
                    ...selectedCandidates.map((c:any) =>
                      `${c.name},${c.currentRole},${c.location},${c.matchScore}%,${c.engagementStatus}`)
                  ].join('\n');
                  const blob = new Blob([csv], { type: 'text/csv' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `${filters.poolName || 'pool'}_candidates.csv`;
                  a.click();
                },
              },
            ].map((action, i) => (
              <button key={i} onClick={action.action}
                className={`w-full flex items-center gap-3 p-3 bg-white border border-slate-100 rounded-xl transition-all text-left ${action.color}`}>
                <span className="text-base">{action.icon}</span>
                <div className="flex-1">
                  <p className="text-xs font-bold text-slate-800">{action.label}</p>
                  <p className="text-[10px] text-slate-400">{action.desc}</p>
                </div>
                <ArrowRight size={12} className="text-slate-300" />
              </button>
            ))}
          </div>
        </div>

        {/* ── SECTION 4 — CAMPAIGN TEMPLATE ── */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Suggested Campaign Template</h3>
          <div className="p-5 bg-white border border-slate-100 rounded-[24px] shadow-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                <Megaphone size={20} />
              </div>
              <h4 className="font-bold text-slate-800 text-sm">
                {filters.poolName ? filters.poolName.split('–')[0].trim() + ' Outreach' : 'Senior Tech Outreach'}
              </h4>
            </div>
            <div className="space-y-1.5 text-xs border-t border-slate-50 pt-3">
              {[
                { label: 'Audience', value: allMatches.length > 0 ? `${selectedCandidates.length} candidates · ${filters.location || 'UAE'}` : '142 Engineers · Abu Dhabi' },
                { label: 'Template', value: 'Personalised Outreach' },
                { label: 'Schedule', value: 'Tue 10AM · +3 day follow-up' },
              ].map(r => (
                <div key={r.label} className="flex justify-between">
                  <span className="text-slate-400 font-bold">{r.label}:</span>
                  <span className="font-bold text-slate-700">{r.value}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={step === 'results' ? handleLaunchCampaign : undefined}
                className="flex-1 py-2 bg-[#0d9488] text-white text-xs font-bold rounded-xl hover:bg-teal-700 transition-all">
                {step === 'sent' ? '✓ Sent' : isLaunching ? '⏳ Generating...' : 'Launch Campaign'}
              </button>
              <button className="flex-1 py-2 border-2 border-[#0d9488] text-[#0d9488] text-xs font-bold rounded-xl hover:bg-teal-50">
                Edit
              </button>
            </div>
            {sidebarError && <p className="text-red-500 text-xs font-medium">{sidebarError}</p>}
            <p className="text-[10px] text-slate-400 italic text-center">Auto-generated · based on your prompt</p>
          </div>
        </div>

        {/* ── SECTION 5 — OUTREACH MESSAGE ── */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Suggested Outreach Message</h3>
          <div className="p-5 bg-[#f8fafc] border border-slate-100 rounded-[24px] space-y-2">
            {campaign ? (
              <>
                <p className="text-xs font-bold text-slate-700">{campaign.subject}</p>
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-5">{campaign.body}</p>
                <span className="text-[10px] text-teal-500 font-bold">✓ Auto-Generated</span>
              </>
            ) : (
              <>
                <p className="text-xs font-bold text-slate-800">Dear {'{{First Name}}'},</p>
                <p className="text-xs text-slate-500 leading-relaxed">
                  We have exciting opportunities matching your background in{' '}
                  {filters.skills?.[0] || 'this field'}.
                  Click &quot;Launch Campaign&quot; to generate the full message.
                </p>
              </>
            )}
          </div>
        </div>

        {/* ── SECTION 6 — AI RECRUITER TIPS ── */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">💡 AI Recruiter Tips</h3>
          <div className="space-y-2">
            {(allMatches.length > 0 ? ([
                allMatches.length < 5 && {
                  color: 'bg-amber-50 border-amber-100',
                  text: `Only ${allMatches.length} candidates found. Try removing the location filter or lowering the experience requirement.`,
                },
                avgMatch >= 85 && {
                  color: 'bg-emerald-50 border-emerald-100',
                  text: `${avgMatch}% match confidence — this is a strong pool! Best time to launch outreach.`,
                },
                (avgMatch >= 70 && avgMatch < 85) && {
                  color: 'bg-blue-50 border-blue-100',
                  text: `Good pool quality. Consider adding more skill filters to improve match precision.`,
                },
                allMatches.filter((c:any) => c.engagementStatus === 'Cold').length > allMatches.length / 2 && {
                  color: 'bg-orange-50 border-orange-100',
                  text: `Most candidates are Cold. Run a nurture campaign first before direct outreach.`,
                },
                allMatches.filter((c:any) => c.engagementStatus === 'Active' || c.engagementStatus === 'Engaged').length >= 3 && {
                  color: 'bg-teal-50 border-teal-100',
                  text: `${allMatches.filter((c:any) => c.engagementStatus === 'Active' || c.engagementStatus === 'Engaged').length} candidates are Active or Engaged — prioritise these first.`,
                },
              ] as any[]).filter(Boolean).slice(0, 2)
            : [
                { color: 'bg-blue-50 border-blue-100',    text: 'Use natural language to describe your ideal candidate pool and let AI do the matching.' },
                { color: 'bg-teal-50 border-teal-100',    text: 'Add specific skills (e.g. "React, AWS") to your prompt to get higher match confidence scores.' },
              ]
            ).map((tip: any, i: number) => (
              <div key={i} className={`p-3 rounded-xl border text-xs text-slate-700 leading-relaxed ${tip.color}`}>
                {tip.text}
              </div>
            ))}
          </div>
        </div>

        {/* ── SECTION 7 — PREVIOUS CAMPAIGNS ── */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Previous Campaigns</h3>
          <div className="space-y-2">
            {campaignHistory.slice(0, 3).map((c, i) => (
              <div key={i}
                onClick={() => { setSelectedCampaign(c); setDrawerOpen(true); }}
                className="p-3 bg-white border border-slate-100 rounded-2xl shadow-sm space-y-1.5 hover:shadow-md transition-all cursor-pointer">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs font-bold text-slate-800 leading-tight">{c.poolName}</p>
                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold whitespace-nowrap ${
                    c.status === 'Sent'      ? 'bg-emerald-50 text-emerald-600' :
                    c.status === 'Scheduled' ? 'bg-blue-50 text-blue-600' :
                                               'bg-slate-100 text-slate-500'
                  }`}>{c.status}</span>
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-400">
                  <span>👥 {c.audienceCount}</span>
                  <span>📍 {c.location}</span>
                  <span>🕐 {c.sentAt}</span>
                </div>
                <div className="flex justify-end pt-1 border-t border-slate-50">
                  <button
                    onClick={e => { e.stopPropagation(); setSelectedCampaign(c); setDrawerOpen(true); }}
                    className="text-[10px] font-bold text-teal-600 flex items-center gap-1 hover:gap-2 transition-all">
                    Preview <ArrowRight size={10} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </aside>

      {/* ── CAMPAIGN PREVIEW DRAWER ───────── */}
      <>
        {/* Dark overlay */}
        {drawerOpen && (
          <div
            onClick={() => setDrawerOpen(false)}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0,0,0,0.3)',
              zIndex: 40,
              backdropFilter: 'blur(2px)',
            }}
          />
        )}

        {/* Drawer panel */}
        <div style={{
          position: 'fixed',
          top: 0, right: 0, bottom: 0,
          width: '480px',
          background: 'white',
          boxShadow: '-8px 0 40px rgba(0,0,0,0.12)',
          zIndex: 50,
          transform: drawerOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}>

          {/* Drawer Header */}
          <div style={{
            padding: '20px 24px',
            borderBottom: '1px solid #f1f5f9',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            background: 'white',
          }}>
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#1e293b', margin: 0 }}>
                Campaign Preview
              </h3>
              <p style={{ fontSize: '12px', color: '#94a3b8', margin: '2px 0 0' }}>
                {selectedCampaign?.poolName}
              </p>
            </div>
            <button
              onClick={() => setDrawerOpen(false)}
              style={{
                width: '32px', height: '32px', borderRadius: '8px',
                border: '1px solid #e2e8f0', background: 'white', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '16px', color: '#64748b',
              }}>
              ✕
            </button>
          </div>

          {/* Drawer Body — scrollable */}
          <div style={{
            flex: 1, overflowY: 'auto', padding: '24px',
            display: 'flex', flexDirection: 'column', gap: '20px',
          }}>

            {/* Status banner */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: '12px',
              padding: '14px 16px', background: '#f0fdf4',
              borderRadius: '12px', border: '1px solid #bbf7d0',
            }}>
              <div style={{
                width: '36px', height: '36px', background: '#dcfce7', borderRadius: '10px',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px',
              }}>✅</div>
              <div>
                <p style={{ fontSize: '13px', fontWeight: '700', color: '#166534', margin: 0 }}>
                  Campaign {selectedCampaign?.status}
                </p>
                <p style={{ fontSize: '11px', color: '#4ade80', margin: '2px 0 0' }}>
                  Sent {selectedCampaign?.sentAt} · {selectedCampaign?.audienceCount} candidates reached
                </p>
              </div>
            </div>

            {/* Stats row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
              {[
                { label: 'Sent To',   value: selectedCampaign?.audienceCount || 0, color: '#0d9488' },
                { label: 'Open Rate', value: '64%',                                color: '#2563eb' },
                { label: 'Responses', value: Math.floor((selectedCampaign?.audienceCount || 0) * 0.18), color: '#7c3aed' },
              ].map((stat, i) => (
                <div key={i} style={{ padding: '12px', background: '#f8fafc', borderRadius: '10px', textAlign: 'center' }}>
                  <p style={{ fontSize: '20px', fontWeight: '700', color: stat.color, margin: 0 }}>{stat.value}</p>
                  <p style={{ fontSize: '10px', color: '#94a3b8', margin: '2px 0 0', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Campaign details */}
            <div style={{ background: '#f8fafc', borderRadius: '12px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { label: 'Pool',     value: selectedCampaign?.poolName },
                { label: 'Location', value: selectedCampaign?.location },
                { label: 'Audience', value: `${selectedCampaign?.audienceCount} candidates` },
                { label: 'Sent',     value: selectedCampaign?.sentAt },
                { label: 'Schedule', value: 'Tuesday 10:00 AM' },
                { label: 'Channel',  value: 'Email' },
              ].map((row, i) => (
                <div key={i} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  paddingBottom: '8px', borderBottom: i < 5 ? '1px solid #f1f5f9' : 'none',
                }}>
                  <span style={{ fontSize: '12px', color: '#94a3b8', fontWeight: '600' }}>{row.label}</span>
                  <span style={{ fontSize: '12px', color: '#1e293b', fontWeight: '600' }}>{row.value}</span>
                </div>
              ))}
            </div>

            {/* Email preview */}
            <div>
              <p style={{ fontSize: '11px', fontWeight: '600', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' }}>
                Email Preview
              </p>
              <div style={{ border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden' }}>
                <div style={{ padding: '12px 16px', background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                  <p style={{ fontSize: '12px', fontWeight: '700', color: '#1e293b', margin: 0 }}>
                    Subject: Exciting {selectedCampaign?.poolName.split('–')[0].trim()} Opportunities in {selectedCampaign?.location} — Let's Connect
                  </p>
                </div>
                <div style={{ padding: '16px', fontSize: '12px', color: '#475569', lineHeight: '1.7', background: 'white' }}>
                  <p>Dear {'{{First Name}}'},</p>
                  <br/>
                  <p>I hope this message finds you well. I came across your profile and was impressed by your background.</p>
                  <br/>
                  <p>We are building a talent pool of exceptional professionals in {selectedCampaign?.location}. Based on your profile, you could be a great fit for upcoming opportunities with our clients.</p>
                  <br/>
                  <p>I'd love to schedule a brief 15-minute call. Are you available this week?</p>
                  <br/>
                  <p>Best regards,<br/>Recruitment Smart Team<br/>📧 talent@recruitmentsmart.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Drawer Footer */}
          <div style={{ padding: '16px 24px', borderTop: '1px solid #f1f5f9', display: 'flex', gap: '10px', background: 'white' }}>
            <button
              style={{
                flex: 1, padding: '10px', background: '#0d9488', color: 'white',
                border: 'none', borderRadius: '10px', fontSize: '12px', fontWeight: '700', cursor: 'pointer',
              }}
              onClick={() => {
                setDrawerOpen(false);
                alert('Launching follow-up campaign for ' + selectedCampaign?.poolName);
              }}>
              🚀 Launch Follow-up Campaign
            </button>
            <button
              style={{
                flex: 1, padding: '10px', background: 'white', color: '#475569',
                border: '1px solid #e2e8f0', borderRadius: '10px', fontSize: '12px', fontWeight: '700', cursor: 'pointer',
              }}
              onClick={() => setDrawerOpen(false)}>
              Close
            </button>
          </div>
        </div>
      </>
    </div>
  );
};
