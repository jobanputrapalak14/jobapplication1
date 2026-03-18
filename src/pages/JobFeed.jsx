import { Search, Filter, Briefcase, MapPin, Percent, PlayCircle, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';
import { useState } from 'react';

const jobs = [
  { id: 1, title: 'Senior Frontend Engineer', company: 'Linear', location: 'San Francisco, CA', type: 'Full-time', salary: '$160k - $200k', match: 98, posted: '2h ago', status: 'new' },
  { id: 2, title: 'React Developer', company: 'Stripe', location: 'Remote', type: 'Contract', salary: '$120/hr', match: 92, posted: '5h ago', status: 'viewed' },
  { id: 3, title: 'Full Stack Web Developer', company: 'Vercel', location: 'New York, NY', type: 'Full-time', salary: '$140k - $180k', match: 88, posted: '1d ago', status: 'applied' },
  { id: 4, title: 'UI Engineer', company: 'Notion', location: 'San Francisco, CA', type: 'Full-time', salary: '$150k - $190k', match: 95, posted: '1d ago', status: 'new' },
];

export default function JobFeed() {
  const [activeTab, setActiveTab] = useState('all');

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-fade-in relative pb-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Job Feed</h1>
          <p className="text-textMuted mt-1 text-sm">AI found <span className="text-white font-medium">24 new matches</span> based on your preferences.</p>
        </div>
        
        <div className="flex bg-surfaceHighlight p-1 rounded-xl border border-borderCore w-full md:w-auto">
          {['All Matches', 'Highly Recommended', 'Applied'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab.toLowerCase())}
              className={clsx(
                "px-4 py-1.5 rounded-lg text-sm font-medium transition-all w-full md:w-auto",
                activeTab === tab.toLowerCase() ? "bg-surface text-white shadow-sm" : "text-textMuted hover:text-white"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-textMuted" />
          <input 
            type="text" 
            placeholder="Search roles, companies, keywords..." 
            className="input-field pl-10"
          />
        </div>
        <button className="btn-secondary whitespace-nowrap">
          <Filter className="w-4 h-4" />
          Filters
        </button>
      </div>

      <div className="space-y-4">
        {jobs.map((job) => (
          <Link to={`/jobs/${job.id}`} key={job.id} className="block group">
            <div className="glass-card p-5 hover:border-primary/40 transition-all duration-300 relative overflow-hidden group-hover:-translate-y-1 group-hover:shadow-primary/5">
              
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 group-hover:bg-primary/10 transition-colors"></div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-surfaceHighlight border border-borderCore flex items-center justify-center flex-shrink-0 text-xl font-bold">
                    {job.company.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold flex items-center gap-2">
                      {job.title}
                      {job.status === 'new' && (
                         <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-primary/20 text-primary border border-primary/20">New</span>
                      )}
                    </h3>
                    <div className="text-textMuted text-sm mt-1 flex items-center gap-4 flex-wrap">
                      <span className="flex items-center gap-1.5 hover:text-white transition-colors"><Briefcase className="w-3.5 h-3.5" /> {job.company}</span>
                      <span className="flex items-center gap-1.5 hover:text-white transition-colors"><MapPin className="w-3.5 h-3.5" /> {job.location}</span>
                      <span className="text-textMain font-medium">{job.salary}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 justify-between md:justify-end border-t md:border-t-0 border-borderCore/50 pt-4 md:pt-0">
                  <div className="flex flex-col items-end mr-4">
                    <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                      <Percent className="w-4 h-4" />
                      <span className="text-xl">{job.match}%</span>
                    </div>
                    <span className="text-[10px] text-textMuted uppercase tracking-wider font-semibold">Match Score</span>
                  </div>
                  
                  <div className="flex gap-2">
                    <button className="w-10 h-10 rounded-xl bg-surfaceHighlight hover:bg-surface border border-borderCore flex items-center justify-center text-textMuted hover:text-amber-400 transition-colors" onClick={(e) => {e.preventDefault();}}>
                      <Star className="w-4 h-4" />
                    </button>
                    <button className="btn-primary" onClick={(e) => {e.preventDefault();}}>
                      <PlayCircle className="w-4 h-4" />
                      Auto Apply
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
      
    </div>
  );
}
