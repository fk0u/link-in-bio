import useSWR from 'swr';
import { motion } from 'framer-motion';
import { Star, BookOpen, ExternalLink, Loader2, Calendar } from 'lucide-react';

const fetcher = (url: string) => fetch(url).then(res => res.json());

interface Repo {
  id: number;
  name: string;
  stargazers_count: number;
  language: string;
  description: string;
  html_url: string;
}

interface User {
  public_repos: number;
  followers: number;
}

interface ContributionDay {
    date: string;
    count: number;
    level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionData {
    total: {
        [year: string]: number;
    };
    contributions: ContributionDay[];
}

interface StatsData {
  user: User;
  repos: Repo[];
}

export default function GithubStats() {
  const { data: githubData, error: githubError } = useSWR<StatsData>('/api/github.json', fetcher);
  
  // Fetch specific years as requested
  const { data: data2026 } = useSWR<ContributionData>('https://github-contributions-api.jogruber.de/v4/fk0u?y=2026', fetcher);
  const { data: data2025 } = useSWR<ContributionData>('https://github-contributions-api.jogruber.de/v4/fk0u?y=2025', fetcher);

  const loading = !githubData;

  if (githubError) return <div className="text-red-400 text-center">Failed to load GitHub stats</div>;
  if (loading) return (
    <div className="flex justify-center items-center h-48">
      <Loader2 className="animate-spin text-brand-green" size={32} />
    </div>
  );

  const { user, repos } = githubData!;
  const totalStars = repos?.reduce((acc: number, repo: Repo) => acc + repo.stargazers_count, 0) || 0; 

  return (
    <div className="w-full max-w-4xl mx-auto p-4 space-y-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="grid grid-cols-2 md:grid-cols-3 gap-4"
      >
        <StatCard label="Public Repos" value={user?.public_repos} icon={<BookOpen size={20} />} />
        <StatCard label="Followers" value={user?.followers} icon={<Star size={20} />} />
        <div className="col-span-2 md:col-span-1">
             <StatCard label="Top Repos Stars" value={totalStars} icon={<Star size={20} />} isAccent />
        </div>
      </motion.div>

      {/* Contribution Graphs */}
      <div className="space-y-4">
        <ContributionYear year="2026" data={data2026} delay={0.2} />
        <ContributionYear year="2025" data={data2025} delay={0.3} />
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-brand-white">
          Latest Projects
        </h3>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {repos?.slice(0, 6).map((repo: Repo, i: number) => (
            <RepoCard key={repo.id} repo={repo} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ContributionYear({ year, data, delay }: { year: string, data?: ContributionData, delay: number }) {
    // Function to determine color based on contribution level
    const getLevelColor = (level: number) => {
        switch (level) {
            case 0: return 'bg-white/5';
            case 1: return 'bg-brand-green/20';
            case 2: return 'bg-brand-green/40';
            case 3: return 'bg-brand-green/70';
            case 4: return 'bg-brand-green';
            default: return 'bg-white/5';
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay }}
            className="p-6 rounded-xl border border-brand-green/20 bg-brand-dark/50 backdrop-blur-md overflow-hidden relative"
        >
            <div className="flex items-center gap-2 mb-4 text-brand-white">
                <Calendar size={20} className="text-brand-green" />
                <h3 className="font-bold">Contributions {year}</h3>
                {data && (
                   <span className="text-xs text-gray-400 ml-auto bg-white/5 px-2 py-1 rounded-full">
                       {data.total[year]} Total
                   </span>
                )}
            </div>
            
            {data ? (
                <div className="w-full overflow-x-auto pb-2 scrollbar-hide">
                    <div className="min-w-max">
                        <div className="grid grid-rows-7 grid-flow-col gap-[3px]">
                            {data.contributions.map((day) => (
                                <div 
                                    key={day.date} 
                                    className={`w-3 h-3 rounded-sm ${getLevelColor(day.level)}`}
                                    title={`${day.count} contributions on ${day.date}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            ) : (
                <div className="h-32 flex items-center justify-center text-gray-500">
                    <Loader2 className="animate-spin mr-2" /> Loading Graph...
                </div>
            )}
        </motion.div>
    );
}

function StatCard({ label, value, icon, isAccent }: { label: string, value?: number, icon: any, isAccent?: boolean }) {
    return (
        <div className={`p-4 rounded-xl border backdrop-blur-md bg-white/5 flex flex-col items-center justify-center gap-2
            ${isAccent ? 'border-brand-white/30 shadow-[0_0_15px_rgba(255,255,255,0.1)]' : 'border-brand-green/30 shadow-[0_0_15px_rgba(16,185,129,0.2)]'}
        `}>
            <div className={`${isAccent ? 'text-brand-white' : 'text-brand-green'}`}>{icon}</div>
            <span className="text-2xl font-bold text-white">{value}</span>
            <span className="text-xs text-gray-400 uppercase tracking-wider">{label}</span>
        </div>
    )
}

function RepoCard({ repo, index }: { repo: Repo, index: number }) {
    return (
        <motion.a
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="group relative p-4 rounded-xl bg-white/5 border border-white/10 hover:border-brand-green/50 transition-all hover:-translate-y-1 block"
        >
            <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-white group-hover:text-brand-green transition-colors truncate">{repo.name}</h4>
                <ExternalLink size={16} className="text-gray-500 group-hover:text-white" />
            </div>
            <p className="text-sm text-gray-400 line-clamp-2 mb-3 h-10">{repo.description || "No description provided."}</p>
            <div className="flex justify-between items-center text-xs text-gray-500">
                <span className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-brand-green" />
                    {repo.language || 'Code'}
                </span>
                <span className="flex items-center gap-1 text-brand-white">
                    <Star size={12} /> {repo.stargazers_count}
                </span>
            </div>
        </motion.a>
    )
}
