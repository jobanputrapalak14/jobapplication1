import { MessageSquare, Copy, Edit2, Send, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

const messages = [
  { id: 1, company: 'Linear', recipient: 'Jane Doe (Head of Engineering)', status: 'draft', type: 'Initial Outreach' },
  { id: 2, company: 'Stripe', recipient: 'John Smith (Tech Recruiter)', status: 'sent', type: 'Follow-up' },
  { id: 3, company: 'Vercel', recipient: 'Alice Johnson (Frontend Manager)', status: 'draft', type: 'Cover Letter' },
];

export default function Messages() {
  const [activeMessage, setActiveMessage] = useState(messages[0]);
  const [copied, setCopied] = useState(false);

  const mockContent = `Hi ${activeMessage.recipient.split(' ')[0]},

I noticed the opening for a Frontend Engineer at ${activeMessage.company} and wanted to express my strong interest in joining the team. I've been a huge fan of the user experience and design language that ${activeMessage.company} brings to the developer tools space.

For the past 6 years, I've been deeply focused on building high-performance React applications, optimizing critical rendering paths, and designing accessible component libraries. My recent work at Acme Corp resulted in a 40% reduction in load times across our core dashboards.

I'd love to connect and share more about how my background with React and specialized UX engineering perfectly aligns with what you're building at ${activeMessage.company}.

Best regards,
Palak
[Link to Portfolio]`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(mockContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-fade-in relative pb-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">HR Messaging</h1>
          <p className="text-textMuted mt-1 text-sm">AI-generated outreach messages tailored for recruiters.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-180px)] min-h-[600px]">
        {/* Message List Sidebar */}
        <div className="glass-card flex flex-col overflow-hidden">
           <div className="p-4 border-b border-borderCore bg-surfaceHighlight flex justify-between items-center">
             <h2 className="font-semibold flex items-center gap-2">
               <MessageSquare className="w-5 h-5 text-primary" /> Inbox
             </h2>
             <span className="bg-primary/20 text-primary text-xs font-bold px-2 py-1 rounded-full">{messages.length}</span>
           </div>
           
           <div className="overflow-y-auto flex-1 p-2 space-y-2">
             {messages.map((msg) => (
               <button
                 key={msg.id}
                 onClick={() => setActiveMessage(msg)}
                 className={`w-full text-left p-4 rounded-xl transition-all border ${
                   activeMessage.id === msg.id
                     ? 'bg-primary/10 border-primary/30 shadow-sm shadow-primary/5'
                     : 'border-transparent hover:bg-surfaceHighlight hover:border-borderCore'
                 }`}
               >
                 <div className="flex justify-between items-start mb-1">
                   <h3 className="font-semibold text-sm truncate">{msg.company}</h3>
                   <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded ${
                     msg.status === 'sent' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                   }`}>
                     {msg.status}
                   </span>
                 </div>
                 <p className="text-xs text-textMain mt-1 font-medium">{msg.recipient}</p>
                 <p className="text-xs text-textMuted mt-1">{msg.type}</p>
               </button>
             ))}
           </div>
        </div>

        {/* Editor Area */}
        <div className="glass-card lg:col-span-2 flex flex-col overflow-hidden relative">
           
           <div className="p-4 border-b border-borderCore bg-surfaceHighlight flex flex-col md:flex-row md:items-center justify-between gap-4">
             <div>
               <h2 className="font-bold text-lg">{activeMessage.company}</h2>
               <p className="text-xs text-textMuted mt-1 flex items-center gap-2">
                 <span>To: {activeMessage.recipient}</span>
                 <span className="w-1 h-1 rounded-full bg-borderCore" />
                 <span>Type: {activeMessage.type}</span>
               </p>
             </div>
             <div className="flex gap-2">
                <button 
                  onClick={copyToClipboard}
                  className="btn-secondary px-3 py-1.5 text-sm font-medium"
                >
                  {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Copied' : 'Copy Text'}
                </button>
                {activeMessage.status === 'draft' && (
                  <button className="btn-primary px-3 py-1.5 text-sm font-medium">
                    <Send className="w-4 h-4" /> Send Out
                  </button>
                )}
             </div>
           </div>

           <div className="flex-1 p-6 relative">
             <div className="absolute top-8 right-8 flex items-center gap-2 px-3 py-1.5 rounded-full bg-surfaceHighlight border border-borderCore text-xs font-semibold text-textMuted shadow-sm z-10 transition-opacity hover:opacity-100 opacity-50 cursor-pointer">
               <Edit2 className="w-3.5 h-3.5" />
               Edit Mode
             </div>

             <textarea 
                className="w-full h-full bg-transparent text-textMain text-sm md:text-base leading-relaxed resize-none outline-none placeholder:text-textMuted custom-scrollbar pr-4 font-serif"
                defaultValue={mockContent}
             />
           </div>
        </div>
      </div>
    </div>
  );
}
