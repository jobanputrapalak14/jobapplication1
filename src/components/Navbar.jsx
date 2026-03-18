import { Search, Bell, Activity } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="h-16 px-8 border-b border-borderCore bg-background/80 backdrop-blur-xl sticky top-0 z-10 flex items-center justify-between">
      
      <div className="flex items-center gap-4 w-96">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-textMuted" />
          <input 
            type="text" 
            placeholder="Search jobs, resumes, applications... (Cmd+K)" 
            className="w-full bg-surface Highlight rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-borderCore"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
          <Activity className="w-4 h-4 text-primary animate-pulse" />
          <span className="text-xs font-medium text-primary">AI Agent Active</span>
        </div>
        
        <button className="relative text-textMuted hover:text-textMain transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-danger rounded-full ring-2 ring-background"></span>
        </button>
      </div>
      
    </header>
  );
}
