import { Save, User, Settings2, BellRing, Shield, Link, Database } from 'lucide-react';
import { useState } from 'react';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('agent');

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-fade-in relative pb-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Settings & Preferences</h1>
          <p className="text-textMuted mt-1 text-sm">Configure how your AI Agent operates on your behalf.</p>
        </div>
        <button className="btn-primary">
          <Save className="w-4 h-4" />
          Save Changes
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
        {/* Settings Navigation */}
        <div className="glass-card flex flex-col p-2 space-y-1">
          {[
            { id: 'agent', icon: Settings2, label: 'AI Agent Settings' },
            { id: 'profile', icon: User, label: 'Profile Data' },
            { id: 'integrations', icon: Link, label: 'Integrations' },
            { id: 'data', icon: Database, label: 'Job Sources' },
            { id: 'notifications', icon: BellRing, label: 'Notifications' },
            { id: 'security', icon: Shield, label: 'Security' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-medium ${
                activeTab === tab.id
                  ? 'bg-primary/10 text-primary shadow-sm shadow-primary/5 border border-primary/20'
                  : 'text-textMuted hover:bg-surfaceHighlight hover:text-textMain border border-transparent'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Settings Content Area */}
        <div className="glass-card md:col-span-3 p-8 space-y-8">
          
          <div className="space-y-6">
             <h2 className="text-xl font-bold tracking-tight flex items-center gap-2 border-b border-borderCore pb-4">
               <Settings2 className="w-5 h-5 text-primary" /> AI Automation Rules
             </h2>
             
             <div className="space-y-4">
               <div className="flex items-center justify-between p-4 rounded-xl bg-surfaceHighlight border border-borderCore">
                 <div>
                   <h3 className="font-semibold text-textMain">Auto-Apply Mode</h3>
                   <p className="text-xs text-textMuted mt-1">Let AI automatically submit applications when match score is high.</p>
                 </div>
                 {/* Toggle Switch */}
                 <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background">
                   <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white transition-transform" />
                 </button>
               </div>

               <div className="space-y-2">
                 <label className="text-sm font-semibold text-textMain">Minimum Match Score for Auto-Apply</label>
                 <div className="flex items-center gap-4">
                   <input type="range" min="50" max="100" defaultValue="90" className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary" />
                   <span className="text-sm font-bold text-primary bg-primary/10 px-3 py-1 rounded-lg border border-primary/20 block min-w-[3rem] text-center">90%</span>
                 </div>
               </div>

               <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-textMain">Max Applications / Day</label>
                    <input type="number" defaultValue="20" className="input-field bg-surface text-lg font-bold font-sans" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-textMain">Daily Run Time</label>
                    <input type="time" defaultValue="08:00" className="input-field bg-surface text-lg font-bold font-sans custom-time-input hidden-calendar-icon" />
                  </div>
               </div>
             </div>
          </div>

          <div className="space-y-6 pt-6 border-t border-borderCore">
             <h2 className="text-xl font-bold tracking-tight flex items-center gap-2 pb-4">
                Job Preferences
             </h2>
             
             <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-textMain">Target Roles</label>
                  <input type="text" defaultValue="Frontend Engineer, React Developer, Full Stack Web Developer" className="input-field placeholder-textMuted" />
                  <p className="text-xs text-textMuted">Comma separated list of job titles.</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-textMain">Locations</label>
                    <input type="text" defaultValue="San Francisco, New York, Remote" className="input-field" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-textMain">Minimum Salary (USD)</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-textMuted font-bold">$</span>
                      <input type="number" defaultValue="140000" className="input-field pl-8 font-bold font-sans" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2 pt-4">
                  <label className="text-sm font-semibold text-textMain text-danger flex items-center gap-2">Blacklisted Companies</label>
                  <textarea 
                    defaultValue="Meta, Amazon" 
                    className="input-field bg-danger/5 border-danger/20 text-danger focus:border-danger focus:ring-danger min-h-[80px]"
                    placeholder="Companies AI should never apply to..."
                  />
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}
