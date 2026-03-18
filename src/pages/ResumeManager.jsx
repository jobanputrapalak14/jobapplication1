import { Upload, FileText, Download, RefreshCw, Eye, Trash2 } from 'lucide-react';
import { useState } from 'react';

const resumes = [
  { id: 1, name: 'Palak_Frontend_Linear.pdf', target: 'Linear', date: '2 hours ago', match: 98 },
  { id: 2, name: 'Palak_React_Stripe.pdf', target: 'Stripe', date: '5 hours ago', match: 92 },
  { id: 3, name: 'Palak_FullStack_Vercel.pdf', target: 'Vercel', date: '1 day ago', match: 88 },
];

export default function ResumeManager() {
  const [activeResume, setActiveResume] = useState(resumes[0]);

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-fade-in relative pb-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Resume Manager</h1>
          <p className="text-textMuted mt-1 text-sm">Manage your master resume and AI-tailored versions.</p>
        </div>
        <button className="btn-primary">
          <Upload className="w-4 h-4" />
          Upload Master Resume
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-180px)] min-h-[600px]">
        {/* Sidebar List */}
        <div className="glass-card flex flex-col overflow-hidden">
          <div className="p-4 border-b border-borderCore bg-surfaceHighlight flex justify-between items-center">
            <h2 className="font-semibold flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" /> Generated Resumes
            </h2>
            <span className="bg-primary/20 text-primary text-xs font-bold px-2 py-1 rounded-full">{resumes.length}</span>
          </div>
          <div className="overflow-y-auto flex-1 p-2 space-y-2">
            {resumes.map((resume) => (
              <button
                key={resume.id}
                onClick={() => setActiveResume(resume)}
                className={`w-full text-left p-4 rounded-xl transition-all border ${
                  activeResume.id === resume.id
                    ? 'bg-primary/10 border-primary/30 shadow-sm shadow-primary/5'
                    : 'border-transparent hover:bg-surfaceHighlight hover:border-borderCore'
                }`}
              >
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-medium text-sm truncate pr-2">{resume.name}</h3>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-400/10 px-1.5 py-0.5 rounded">{resume.match}%</span>
                </div>
                <p className="text-xs text-textMuted flex items-center justify-between mt-2">
                  <span>Target: {resume.target}</span>
                  <span>{resume.date}</span>
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Preview Panel */}
        <div className="glass-card lg:col-span-2 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-borderCore bg-surfaceHighlight flex justify-between items-center">
            <div>
              <h2 className="font-semibold text-lg">{activeResume.name}</h2>
              <p className="text-xs text-textMuted mt-1">Generated for: {activeResume.target}</p>
            </div>
            <div className="flex gap-2">
              <button className="btn-secondary px-3 py-1.5 text-sm" title="Preview Mode">
                <Eye className="w-4 h-4" />
              </button>
              <button className="btn-secondary px-3 py-1.5 text-sm">
                <RefreshCw className="w-4 h-4" /> Regenerate
              </button>
              <button className="bg-surface border border-borderCore hover:bg-surfaceHighlight text-textMain px-3 py-1.5 rounded-xl transition-all flex items-center justify-center">
                <Download className="w-4 h-4" />
              </button>
              <button className="bg-surface border border-danger/30 hover:bg-danger/10 text-danger px-3 py-1.5 rounded-xl transition-all flex items-center justify-center">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-8 bg-[#2A313C] relative flex justify-center items-start">
            {/* Minimal Resume Mockup */}
             <div className="w-full max-w-[800px] bg-white text-gray-800 p-10 min-h-[1000px] shadow-2xl rounded-sm scale-95 transform origin-top">
                <header className="border-b-2 border-gray-200 pb-6 mb-6">
                  <h1 className="text-4xl font-bold text-gray-900 tracking-tight">Palak</h1>
                  <p className="text-lg text-gray-500 mt-2 font-medium">Senior Frontend Engineer tailored for {activeResume.target}</p>
                  <div className="flex gap-4 text-sm text-gray-500 mt-4 font-medium">
                    <span>palak@example.com</span>
                    <span>•</span>
                    <span>github.com/palak</span>
                    <span>•</span>
                    <span>linkedin.com/in/palak</span>
                  </div>
                </header>

                <section className="mb-8">
                  <h2 className="text-xl font-bold uppercase tracking-widest text-gray-900 mb-4 border-l-4 border-blue-500 pl-3">Professional Summary</h2>
                  <p className="text-gray-700 leading-relaxed font-serif">
                    Experienced Frontend Engineer specialized in React and modern UI architectures.
                    Proven track record of building accessible, high-performance web applications
                    specifically aligning with the technical needs and design philosophies of {activeResume.target}.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-xl font-bold uppercase tracking-widest text-gray-900 mb-4 border-l-4 border-emerald-500 pl-3">Skills Emphasized</h2>
                   <div className="flex flex-wrap gap-2">
                     {['React 18', 'TypeScript', 'Tailwind CSS', 'Redux / Zustand', 'Next.js', 'Framer Motion'].map(skill => (
                        <span key={skill} className="bg-gray-100 px-3 py-1 rounded text-sm text-gray-700 font-medium">
                          {skill}
                        </span>
                     ))}
                   </div>
                </section>
                
                {/* Visual loading overlay for dramatic effect */}
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent" />
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
