import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useAccent } from "@/context/AccentContext";
import { useAuth } from "@/context/AuthContext";
import { Navbar } from "@/components/Navbar";
import { 
  getValidToken,
  fetchRecentlyPlayed
} from "@/lib/spotify";
import type { RecentlyPlayedItem } from "@/types/spotify";
import { 
  Code,
  Camera,
  Briefcase,
  Send,
  MessageSquare,
  ExternalLink,
  Zap,
  Music
} from "lucide-react";


export function PortfolioPage() {
  const { accentHex } = useAccent();
  const { isAuthenticated } = useAuth();
  const [lastTrack, setLastTrack] = useState<RecentlyPlayedItem | null>(null);

  useEffect(() => {
    if (isAuthenticated) {
      getValidToken().then(token => {
        if (token) {
          fetchRecentlyPlayed(token, 1).then(res => {
            if (res.items.length > 0) setLastTrack(res.items[0]);
          });
        }
      });
    }
  }, [isAuthenticated]);

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white selection:bg-white selection:text-black">
      {/* Navbar */}
      <Navbar isPortfolio />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12 md:py-20 space-y-24">
        
        {/* ── HERO SECTION ── */}
        <section className="relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-4">
              <span className="font-mono text-xs uppercase tracking-[0.5em] text-white/40">
                // DIGITAL ARCHITECT
              </span>
              <div className="h-[1px] flex-1 bg-white/10" />
            </div>

            <h1 className="font-mono font-black text-6xl md:text-9xl uppercase leading-[0.85] tracking-tighter flex overflow-hidden">
              {"ZENNRCH".split("").map((char, index) => (
                <motion.span
                  key={index}
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ 
                    duration: 0.8, 
                    delay: index * 0.05, 
                    ease: [0.22, 1, 0.36, 1] 
                  }}
                >
                  {char}
                </motion.span>
              ))}
              <motion.span 
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.5, type: "spring" }}
                style={{ color: accentHex }}
              >
                .
              </motion.span>
            </h1>

            <div className="flex flex-wrap gap-4">
              {lastTrack && (
                <div className="flex items-center gap-2 border-2 border-white/20 px-3 py-1.5 bg-[#1DB954]/10 backdrop-blur-sm animate-pulse-neon">
                  <Music className="w-3.5 h-3.5 text-[#1DB954]" />
                  <span className="font-mono text-[9px] font-bold tracking-widest uppercase truncate max-w-[150px]">
                    VIBE: {lastTrack.track.name}
                  </span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Decorative element */}
          <motion.div 
            animate={{ 
              y: [0, -10, 0],
              rotate: [0, 2, 0]
            }}
            transition={{ 
              duration: 5, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="absolute -top-10 -right-10 w-40 h-40 border-r-4 border-t-4 pointer-events-none opacity-20"
            style={{ borderColor: accentHex }}
          />
        </section>

        {/* ── BENTO GRID ── */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* About Card */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            whileHover={{ 
              y: -8, 
              transition: { type: "spring", stiffness: 400, damping: 10 } 
            }}
            className="md:col-span-8 border-3 border-white p-8 relative overflow-hidden group shadow-brutal bg-surface"
          >
            <div className="relative z-10 space-y-4">
              <h2 className="font-mono font-black text-3xl uppercase">WHO AM I?</h2>
              <p className="font-mono text-white/60 leading-relaxed max-w-2xl">
                cuman manusia biasa yang tertarik ke banyak hal aja, soo everyone call me zenn, di dunia ini banyak hal yang menarik jadi, sebisa mungkin diri ini melakukan banyak hal yang disukai, dari mulai sulap, crochet, coding, photography, music, dan banyak hal lainnya, begitu juga dengan manusia lainnya, semua orang itu unik dengan caranya masing-masing, dan semua orang berhak untuk berbahagia dengan caranya masing-masing.
              </p>
              <div className="pt-4 flex gap-6">
                <div className="space-y-1">
                  <div className="font-mono text-[10px] text-white/30 uppercase">Location</div>
                  <div className="font-mono text-sm uppercase">Cianjur</div>
                </div>
                <div className="space-y-1">
                  <div className="font-mono text-[10px] text-white/30 uppercase">Birthday</div>
                  <div className="font-mono text-sm uppercase text-acid">13/07</div>
                </div>
              </div>
            </div>
            {/* Background pattern */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute top-0 right-0 w-32 h-32 opacity-[0.03] pointer-events-none"
            >
              <Zap className="w-full h-full" />
            </motion.div>
          </motion.div>

          {/* Connect Card */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ 
              y: -8, 
              transition: { type: "spring", stiffness: 400, damping: 10 } 
            }}
            className="md:col-span-4 border-3 border-white p-8 shadow-brutal bg-panel flex flex-col justify-between"
            style={{ boxShadow: `6px 6px 0px ${accentHex}` }}
          >
            <h2 className="font-mono font-black text-3xl uppercase">CONNECT</h2>
            <div className="space-y-3 mt-8">
              <SocialLink href="https://www.instagram.com/aruthtale/" icon={<Camera size={20} />} label="Instagram" />
              <SocialLink href="https://www.tiktok.com/@aruthtale" icon={<Briefcase size={20} />} label="TikTok" />
              <SocialLink href="https://open.spotify.com/user/31d4psh6tebtpg66hlfvkbuh5ly4?si=ede768a7ed214748" icon={<Send size={20} />} label="Spotify" />
              <SocialLink href="https://discord.com/invite/elloe?fbclid=PAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQMMjU2MjgxMDQwNTU4AAGnDJj_dZJM2oR7Og61hXJRhVZc4bifXOr0xosCaqbHOjEmxb9jPof8svb4JHw_aem_CXkHEljaz1sKR4fmJjP1iw" icon={<MessageSquare size={20} />} label="Discord" />
            </div>
          </motion.div>
        </section>

        {/* ── SPOTIFY RECENTLY PLAYED ── */}
        <section className="space-y-8">
          <div className="flex items-center justify-between border-b-2 border-white/10 pb-4">
            <div className="space-y-1">
              <h2 className="font-mono font-black text-4xl uppercase">SPOTIFY ACTIVITY</h2>
              <p className="font-mono text-[10px] text-white/30 uppercase tracking-[0.2em]">Recently Played README Generator</p>
            </div>
            <div className="flex items-center gap-2 text-[#1DB954] font-mono text-[10px] font-bold tracking-tighter">
              <div className="w-2 h-2 rounded-full bg-[#1DB954] animate-pulse" />
              LIVE STATUS
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="border-3 border-white p-2 md:p-4 bg-panel shadow-brutal overflow-hidden"
            style={{ boxShadow: `8px 8px 0px ${accentHex}` }}
          >
            <div className="bg-black/40 backdrop-blur-sm p-4 md:p-8 border-2 border-white/5 flex justify-center items-start overflow-x-auto min-h-[200px] scrollbar-thin scrollbar-thumb-white/20">
              <img 
                src="https://spotify-recently-played-readme.vercel.app/api?user=31d4psh6tebtpg66hlfvkbuh5ly4&count=5&unique=true" 
                alt="Spotify Recently Played"
                className="min-w-[600px] md:min-w-0 md:max-w-full h-auto"
                loading="lazy"
              />
            </div>
            
            <div className="mt-4 flex justify-end items-center px-2">
              <a 
                href="https://open.spotify.com/user/31d4psh6tebtpg66hlfvkbuh5ly4" 
                target="_blank" 
                rel="noopener noreferrer"
                className="font-mono text-[9px] text-white/40 hover:text-white transition-colors flex items-center gap-1 border-b border-transparent hover:border-white"
              >
                VIEW SPOTIFY PROFILE <ExternalLink size={10} />
              </a>
            </div>
          </motion.div>
        </section>

      </main>

      {/* Footer Tape */}
      <footer className="mt-20 border-t-3 border-white py-10 bg-void">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-mono text-xs text-white/30 uppercase tracking-[0.3em]">
            © 2026 ZENNRCH // ALL RIGHTS RESERVED
          </div>
          <div className="flex gap-8 font-mono text-[10px] text-white/20 uppercase tracking-widest">
            <span>Built with React + Vite</span>
            <span>Design by Raw Aesthetics</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function StatusBadge({ icon, text }: { icon: React.ReactNode, text: string }) {
  return (
    <div className="flex items-center gap-2 border-2 border-white/20 px-3 py-1.5 bg-panel/50 backdrop-blur-sm">
      <span className="text-white/40">{icon}</span>
      <span className="font-mono text-[10px] font-bold tracking-widest uppercase">{text}</span>
    </div>
  );
}

function SocialLink({ icon, label, href }: { icon: React.ReactNode, label: string, href: string }) {
  const { accentHex } = useAccent();
  return (
    <a 
      href={href}
      className="flex items-center justify-between group border-2 border-white/10 p-3 hover:border-white transition-all duration-200"
    >
      <div className="flex items-center gap-3">
        <span className="text-white/40 group-hover:text-white transition-colors">{icon}</span>
        <span className="font-mono text-sm uppercase tracking-wider">{label}</span>
      </div>
      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: accentHex }} />
    </a>
  );
}
