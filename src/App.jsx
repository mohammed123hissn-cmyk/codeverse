import { useState } from 'react';
import {
  Code2,
  Terminal,
  Layers,
  Cpu,
  Sparkles,
  ArrowLeft,
  CheckCircle2,
  Search,
} from 'lucide-react';

const TRACKS = [
  {
    id: 'frontend',
    title: 'تطوير الواجهات الحديثة',
    level: 'مبتدئ → متقدم',
    summary: 'React، إدارة الحالة، وبناء واجهات سريعة ومتجاوبة.',
    icon: Layers,
    modules: ['HTML & CSS الحديث', 'JavaScript ES6+', 'React & Vite', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    title: 'الأنظمة وقواعد البيانات',
    level: 'متوسط',
    summary: 'تصميم APIs، المصادقة، ونمذجة البيانات الموثوقة.',
    icon: Terminal,
    modules: ['REST & GraphQL', 'PostgreSQL & Supabase', 'الأمن والـ Auth', 'النشر والـ CI/CD'],
  },
  {
    id: 'ai',
    title: 'هندسة التطبيقات الذكية',
    level: 'متقدم',
    summary: 'دمج النماذج اللغوية، بناء الوكلاء، وتقييم المخرجات.',
    icon: Cpu,
    modules: ['Prompt Engineering', 'RAG & Embeddings', 'Tool Calling', 'مراقبة الأداء'],
  },
];

export default function App() {
  const [selectedTrack, setSelectedTrack] = useState(TRACKS[0]);
  const [query, setQuery] = useState('');
  const [completed, setCompleted] = useState({});

  const filteredTracks = TRACKS.filter(
    (t) =>
      t.title.includes(query.trim()) ||
      t.summary.includes(query.trim()) ||
      t.modules.some((m) => m.toLowerCase().includes(query.trim().toLowerCase()))
  );

  const toggleModule = (mod) => {
    setCompleted((prev) => ({ ...prev, [mod]: !prev[mod] }));
  };

  const ActiveIcon = selectedTrack.icon;

  return (
    <div dir="rtl" className="min-h-screen bg-[#06070d] text-white selection:bg-cyan-500/30">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#0a0c16]/80 backdrop-blur sticky top-0 z-10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 border border-cyan-400/30 text-cyan-300">
              <Code2 className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-wide">CODEVERSE</h1>
              <p className="text-xs text-slate-400">منظومة البرمجة التفاعلية</p>
            </div>
          </div>

          <div className="relative w-56 sm:w-72">
            <Search className="pointer-events-none absolute right-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث عن مسار أو تقنية..."
              className="w-full rounded-lg border border-white/10 bg-white/5 py-2 pr-9 pl-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 py-10">
        <section className="mb-10 rounded-2xl border border-white/10 bg-gradient-to-l from-cyan-500/10 via-indigo-500/10 to-transparent p-6 sm:p-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs text-cyan-300 mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            النسخة الثانية — جاهزة للنشر على Vercel
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight">
            ابنِ مهاراتك البرمجية بخطوات عملية واضحة
          </h2>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-300 leading-relaxed">
            اختر مساراً، تابع الوحدات الأساسية، وعلّم على ما أنجزته. يمكنك لاحقاً استبدال هذا الملف
            بالنسخة الكاملة من المنصة دون تغيير أي إعدادات.
          </p>
        </section>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Tracks List */}
          <div className="space-y-3 lg:col-span-5">
            {filteredTracks.length === 0 ? (
              <div className="rounded-xl border border-white/10 bg-white/5 p-6 text-center text-sm text-slate-400">
                لا توجد مسارات مطابقة لبحثك.
              </div>
            ) : (
              filteredTracks.map((track) => {
                const Icon = track.icon;
                const active = selectedTrack.id === track.id;
                return (
                  <button
                    key={track.id}
                    onClick={() => setSelectedTrack(track)}
                    className={`w-full text-right rounded-xl border p-4 transition ${
                      active
                        ? 'border-cyan-400/60 bg-cyan-500/10'
                        : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.06]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-white/10 p-2 text-cyan-300">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-bold text-base">{track.title}</h3>
                          <span className="text-xs text-slate-400">{track.level}</span>
                        </div>
                      </div>
                      <ArrowLeft className="h-4 w-4 text-slate-400 mt-1" />
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-slate-300">{track.summary}</p>
                  </button>
                );
              })
            )}
          </div>

          {/* Track Details */}
          <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="rounded-xl bg-cyan-500/15 p-2.5 text-cyan-300">
                <ActiveIcon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold">{selectedTrack.title}</h3>
                <p className="text-xs text-slate-400">{selectedTrack.summary}</p>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {selectedTrack.modules.map((mod) => {
                const isDone = !!completed[mod];
                return (
                  <button
                    key={mod}
                    onClick={() => toggleModule(mod)}
                    className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-right transition ${
                      isDone
                        ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-200'
                        : 'border-white/10 bg-white/[0.02] hover:bg-white/[0.05]'
                    }`}
                  >
                    <span className="text-sm font-medium">{mod}</span>
                    <CheckCircle2
                      className={`h-5 w-5 ${isDone ? 'text-emerald-400' : 'text-slate-600'}`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
