import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Briefcase, Send, MessageCircle, CalendarDays, Activity, CheckCircle2 } from 'lucide-react';
import clsx from 'clsx';

const stats = [
  { label: 'Jobs Found', value: '1,284', icon: Briefcase, color: 'text-blue-500', bg: 'bg-blue-500/10' },
  { label: 'Applications Sent', value: '342', icon: Send, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
  { label: 'Responses', value: '45', icon: MessageCircle, color: 'text-amber-500', bg: 'bg-amber-500/10' },
  { label: 'Interviews', value: '12', icon: CalendarDays, color: 'text-fuchsia-500', bg: 'bg-fuchsia-500/10' },
];

const data = [
  { name: 'Mon', applications: 24 },
  { name: 'Tue', applications: 35 },
  { name: 'Wed', applications: 42 },
  { name: 'Thu', applications: 18 },
  { name: 'Fri', applications: 30 },
  { name: 'Sat', applications: 15 },
  { name: 'Sun', applications: 40 },
];

const activityFeed = [
  { id: 1, action: "Applied to Frontend Engineer at Stripe", time: "2 mins ago", status: "success" },
  { id: 2, action: "Generated custom resume for Linear", time: "15 mins ago", status: "success" },
  { id: 3, action: "Found 24 new matching jobs", time: "1 hour ago", status: "success" },
  { id: 4, action: "Application failed for Vercel (Captcha)", time: "2 hours ago", status: "failed" },
];

export default function Dashboard() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Welcome back, Palak</h1>
          <p className="text-textMuted mt-1 text-sm">Here's what your AI agent has been up to today.</p>
        </div>
        <div className="bg-surfaceHighlight px-4 py-2 rounded-xl flex items-center gap-3 border border-borderCore">
          <div className="relative flex min-h-[12px] min-w-[12px]">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-textMuted leading-tight uppercase font-bold tracking-wider">Agent Status</span>
            <span className="text-sm font-medium text-white">Customizing Resume...</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="glass-card p-5 group hover:border-textMuted/30 transition-colors">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-textMuted">{stat.label}</p>
                <div className="mt-2 text-3xl font-bold font-sans tracking-tight">{stat.value}</div>
              </div>
              <div className={clsx("p-2 rounded-xl", stat.bg)}>
                <stat.icon className={clsx("w-5 h-5", stat.color)} />
              </div>
            </div>
            <div className="mt-4 flex items-center text-xs text-emerald-400 font-medium">
              <Activity className="w-3 h-3 mr-1" />
              <span>+14% from last week</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass-card p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">Applications Over Time</h2>
            <select className="bg-surfaceHighlight border border-borderCore rounded-lg px-3 py-1 text-sm outline-none focus:border-primary">
              <option>This Week</option>
              <option>Last Week</option>
              <option>This Month</option>
            </select>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{fill: '#1A2333'}}
                  contentStyle={{ backgroundColor: '#131B2A', borderColor: '#1E293B', borderRadius: '12px' }}
                  itemStyle={{ color: '#F8FAFC' }}
                />
                <Bar dataKey="applications" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6 flex flex-col">
          <h2 className="text-lg font-semibold mb-6">Recent Activity</h2>
          <div className="flex-1 space-y-4 pr-2">
            {activityFeed.map((item) => (
              <div key={item.id} className="flex gap-4 group">
                <div className="relative mt-1">
                  <div className="absolute top-4 left-1/2 -ml-px h-full w-0.5 bg-borderCore last:hidden"></div>
                  <div className={clsx(
                    "relative w-3 h-3 rounded-full ring-4 ring-background",
                    item.status === 'success' ? 'bg-emerald-500' : 'bg-danger'
                  )} />
                </div>
                <div className="pb-4">
                  <p className="text-sm font-medium text-textMain">{item.action}</p>
                  <span className="text-xs text-textMuted mt-1 block">{item.time}</span>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 text-center text-sm text-primary hover:text-primaryHover font-medium py-2 transition-colors">
            View All Activity
          </button>
        </div>
      </div>
    </div>
  );
}
