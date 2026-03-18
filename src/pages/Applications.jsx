import { Search, Filter, MoreHorizontal, CheckCircle2, XCircle, Clock, Calendar } from 'lucide-react';

const applications = [
  { id: 1, company: 'Linear', role: 'Senior Frontend Engineer', date: 'Oct 24, 2023', status: 'interview', match: 98 },
  { id: 2, company: 'Stripe', role: 'React Developer', date: 'Oct 23, 2023', status: 'applied', match: 92 },
  { id: 3, company: 'Vercel', role: 'Full Stack Web Developer', date: 'Oct 20, 2023', status: 'rejected', match: 88 },
  { id: 4, company: 'Notion', role: 'UI Engineer', date: 'Oct 25, 2023', status: 'pending', match: 95 },
  { id: 5, company: 'Figma', role: 'Frontend Engineer', date: 'Oct 18, 2023', status: 'interview', match: 91 },
];

const statusConfig = {
  applied: { color: 'bg-primary/20 text-primary', icon: CheckCircle2, label: 'Applied' },
  interview: { color: 'bg-fuchsia-500/20 text-fuchsia-400', icon: Calendar, label: 'Interview' },
  rejected: { color: 'bg-danger/20 text-danger', icon: XCircle, label: 'Rejected' },
  pending: { color: 'bg-amber-500/20 text-amber-400', icon: Clock, label: 'Pending AI' },
};

export default function Applications() {
  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-fade-in relative pb-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Applications Tracker</h1>
          <p className="text-textMuted mt-1 text-sm">Monitor the status of your AI-submitted job applications.</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-textMuted" />
          <input 
            type="text" 
            placeholder="Search by company, role, or status..." 
            className="input-field pl-10"
          />
        </div>
        <button className="btn-secondary whitespace-nowrap">
          <Filter className="w-4 h-4" />
          Filters
        </button>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto min-h-[400px]">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-surfaceHighlight border-b border-borderCore text-textMuted uppercase text-[10px] tracking-wider font-semibold">
              <tr>
                <th className="px-6 py-4">Company</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Date Applied</th>
                <th className="px-6 py-4">Match Score</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-borderCore">
              {applications.map((app) => {
                const StatusIcon = statusConfig[app.status].icon;
                return (
                  <tr key={app.id} className="hover:bg-surfaceHighlight/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-surface border border-borderCore flex items-center justify-center font-bold shadow-sm">
                          {app.company.charAt(0)}
                        </div>
                        <span className="font-semibold">{app.company}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-textMuted group-hover:text-textMain transition-colors">
                      {app.role}
                    </td>
                    <td className="px-6 py-4 text-textMuted">
                      {app.date}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-surfaceHighlight rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-emerald-400 rounded-full" 
                            style={{ width: `${app.match}%` }}
                          />
                        </div>
                        <span className="text-xs font-bold text-emerald-400">{app.match}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border border-current/20 ${statusConfig[app.status].color}`}>
                        <StatusIcon className="w-3.5 h-3.5" />
                        {statusConfig[app.status].label}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-textMuted hover:text-white p-1 rounded transition-colors group-hover:bg-surface border border-transparent group-hover:border-borderCore">
                        <MoreHorizontal className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
