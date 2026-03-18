import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Briefcase, FileText, MessageSquare, ListTodo, Settings, Sparkles } from 'lucide-react';
import clsx from 'clsx';

const navItems = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/jobs', icon: Briefcase, label: 'Job Feed' },
  { path: '/applications', icon: ListTodo, label: 'Applications' },
  { path: '/resumes', icon: FileText, label: 'Resumes' },
  { path: '/messages', icon: MessageSquare, label: 'HR Messages' },
];

export default function Sidebar() {
  return (
    <aside className="w-64 border-r border-borderCore bg-surface/50 backdrop-blur-xl h-screen flex flex-col justify-between fixed left-0 top-0">
      <div>
        <div className="h-16 flex items-center px-6 border-b border-borderCore">
          <Sparkles className="text-primary w-6 h-6 mr-3" />
          <h1 className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-400">
            Agentic AI
          </h1>
        </div>
        
        <nav className="p-4 space-y-1 mt-4">
          <div className="text-xs font-semibold text-textMuted uppercase tracking-wider mb-4 px-2">Main Menu</div>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                clsx(
                  'flex items-center gap-3 px-3 py-2 rounded-xl transition-all duration-200 group',
                  isActive 
                    ? 'bg-primary/10 text-primary font-medium' 
                    : 'text-textMuted hover:bg-surfaceHighlight hover:text-textMain'
                )
              }
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="p-4">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            clsx(
              'flex items-center gap-3 px-3 py-2 rounded-xl transition-all duration-200',
              isActive 
                ? 'bg-primary/10 text-primary font-medium' 
                : 'text-textMuted hover:bg-surfaceHighlight hover:text-textMain'
            )
          }
        >
          <Settings className="w-5 h-5" />
          Settings
        </NavLink>
        
        <div className="mt-4 p-4 rounded-xl bg-surfaceHighlight border border-borderCore flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-fuchsia-500 flex items-center justify-center text-sm font-bold shadow-lg shadow-primary/20">
              P
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium">Palak</span>
              <span className="text-xs text-textMuted">Pro Plan</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
