import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Brain, Cpu, FileText, Send, Building, MapPin, DollarSign, Clock } from 'lucide-react';

const mockJob = {
  title: 'Senior Frontend Engineer',
  company: 'Linear',
  location: 'San Francisco, CA (Hybrid)',
  salary: '$160,000 - $200,000',
  type: 'Full-time',
  posted: '2 days ago',
  description: `We are looking for a Senior Frontend Engineer to help us build the future of software development tools. You will be responsible for creating intuitive, performant, and beautiful interfaces.

Requirements:
- 5+ years of experience with React, TypeScript, and modern CSS
- Deep understanding of browser performance and web APIs
- Experience building complex, interactive applications
- Passion for design and user experience`,
  skills: ['React', 'TypeScript', 'Tailwind CSS', 'Performance Optimization', 'UX Design'],
  matchScore: 98,
  aiInsights: [
    "Your 6 years of React experience maps perfectly to their requirements.",
    "Highlighted your open-source UI library in the custom resume.",
    "Drafted cover letter focusing on your performance optimization rewrite at Stripe."
  ]
};

export default function JobDetail() {
  const { id } = useParams();

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-fade-in relative pb-10">
      <Link to="/jobs" className="flex items-center gap-2 text-textMuted hover:text-white transition-colors text-sm w-fit group">
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to Feed
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card p-8 group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 transition-colors"></div>
            
            <div className="flex items-start gap-6">
               <div className="w-20 h-20 rounded-2xl bg-surfaceHighlight border border-borderCore flex items-center justify-center flex-shrink-0 text-3xl font-bold shadow-lg shadow-black/50">
                  {mockJob.company.charAt(0)}
               </div>
               <div className="flex-1">
                 <h1 className="text-3xl font-bold tracking-tight mb-2">{mockJob.title}</h1>
                 <p className="text-lg text-textMuted flex items-center gap-2">
                   {mockJob.company} • {mockJob.location}
                 </p>
                 <div className="flex flex-wrap gap-3 mt-4">
                   <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-borderCore text-sm font-medium"><DollarSign className="w-4 h-4 text-emerald-400" /> {mockJob.salary}</span>
                   <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-borderCore text-sm font-medium"><Building className="w-4 h-4 text-blue-400" /> {mockJob.type}</span>
                   <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-borderCore text-sm font-medium"><Clock className="w-4 h-4 text-amber-400" /> {mockJob.posted}</span>
                 </div>
               </div>
            </div>

            <div className="mt-8 pt-8 border-t border-borderCore">
              <h2 className="text-xl font-semibold mb-4">Job Description</h2>
              <p className="text-textMuted leading-relaxed whitespace-pre-line text-sm md:text-base">
                {mockJob.description}
              </p>
            </div>
            
            <div className="mt-8">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-textMuted mb-3">Required Skills Context</h3>
              <div className="flex flex-wrap gap-2">
                {mockJob.skills.map((skill) => (
                  <span key={skill} className="px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-6 border-l-4 border-l-primary relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <Brain className="w-32 h-32" />
            </div>
            
            <h3 className="text-lg font-bold flex items-center gap-2 relative z-10">
              <Cpu className="w-5 h-5 text-primary" /> AI Match Analysis
            </h3>
            
            <div className="mt-6 flex items-center justify-center relative z-10">
              <div className="relative w-32 h-32 flex items-center justify-center bg-surfaceHighlight border border-borderCore rounded-full shadow-inner before:absolute before:-inset-1 before:bg-gradient-to-tr before:from-primary/20 before:to-emerald-500/20 before:rounded-full before:-z-10 before:blur-md">
                <div className="text-center">
                  <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-emerald-400 to-primary">
                    {mockJob.matchScore}%
                  </span>
                  <span className="text-xs uppercase font-bold tracking-widest text-textMuted block mt-1">Match</span>
                </div>
              </div>
            </div>

            <ul className="mt-8 space-y-4 relative z-10">
              {mockJob.aiInsights.map((insight, i) => (
                <li key={i} className="flex gap-3 text-sm text-textMuted">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                  <span>{insight}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-6 border-t border-borderCore space-y-3 relative z-10 flex flex-col items-stretch">
              <button className="btn-primary w-full py-3 text-lg font-bold">
                <Send className="w-5 h-5" /> Apply with AI Agent
              </button>
              <div className="flex gap-3 mt-2">
                <button className="flex-1 btn-secondary py-2.5">
                  <FileText className="w-4 h-4" /> View Resume
                </button>
                <button className="flex-1 btn-secondary py-2.5">
                  <FileText className="w-4 h-4" /> View Letter
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
