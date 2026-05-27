'use client';

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0a0a0f]">
      <div className="relative flex flex-col items-center gap-8">
        {/* Animated rings */}
        <div className="relative w-24 h-24">
          <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#00d4ff] animate-spin" style={{ animationDuration: '1s' }} />
          <div className="absolute inset-2 rounded-full border-2 border-transparent border-t-[#a855f7] animate-spin" style={{ animationDuration: '1.5s', animationDirection: 'reverse' }} />
          <div className="absolute inset-4 rounded-full border-2 border-transparent border-t-[#22d3ee] animate-spin" style={{ animationDuration: '2s' }} />
          <div className="absolute inset-[22px] rounded-full bg-gradient-to-br from-[#00d4ff]/20 to-[#a855f7]/20 backdrop-blur-sm" />
        </div>
        {/* Text */}
        <div className="flex flex-col items-center gap-2">
          <p className="text-sm font-medium tracking-[0.3em] uppercase text-[#00d4ff]/60">Loading</p>
          <div className="flex gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00d4ff] animate-bounce" style={{ animationDelay: '0s' }} />
            <span className="w-1.5 h-1.5 rounded-full bg-[#a855f7] animate-bounce" style={{ animationDelay: '0.2s' }} />
            <span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee] animate-bounce" style={{ animationDelay: '0.4s' }} />
          </div>
        </div>
      </div>
    </div>
  );
}
