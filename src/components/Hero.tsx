import Link from "next/link";
import { Download } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h1 className="mx-auto max-w-4xl text-5xl font-medium tracking-tight text-white sm:text-7xl mb-6 text-balance">
          #1 Undetectable AI for Meetings
        </h1>
        <p className="mx-auto max-w-2xl text-lg sm:text-xl text-gray-400 mb-10 text-balance">
          Cluely takes perfect meeting notes and gives real-time answers, all while completely undetectable
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="#download" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-full text-base font-medium transition-colors border border-white/10 w-full sm:w-auto justify-center">
            <Download className="w-5 h-5" />
            <span>Download on the App Store</span>
          </Link>
          <Link href="#get-app" className="bg-white text-black px-6 py-3 rounded-full text-base font-medium hover:bg-gray-200 transition-colors w-full sm:w-auto">
            Get the desktop app
          </Link>
        </div>

        {/* Mockup visualization area */}
        <div className="mt-20 relative mx-auto max-w-5xl">
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 bottom-0 h-32" />
          <div className="rounded-2xl border border-white/10 bg-black/50 backdrop-blur-sm p-4 relative overflow-hidden shadow-2xl">
            {/* Window header */}
            <div className="flex items-center gap-2 mb-4 px-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>

            {/* Floating Assistant UI Mockup */}
            <div className="max-w-md mx-auto bg-[#1C1C1C] rounded-xl border border-white/10 overflow-hidden shadow-2xl transform translate-y-8">
              <div className="p-4 border-b border-white/10">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                    Recording
                  </div>
                  <button className="text-xs bg-white/10 px-2 py-1 rounded text-gray-300">Hide</button>
                </div>
                <div className="text-sm font-medium mb-1">What should I say?</div>
                <div className="text-sm text-gray-300 leading-relaxed">
                  “A discounted cash flow model values a company by projecting future free cash flows and discounting them to present value using the weighted average cost of capital.”
                </div>
              </div>
              <div className="p-2 flex gap-2">
                <button className="flex-1 bg-white/5 hover:bg-white/10 text-xs py-2 rounded border border-white/5 transition-colors">Assist</button>
                <button className="flex-1 bg-white/5 hover:bg-white/10 text-xs py-2 rounded border border-white/5 transition-colors">Follow-up</button>
                <button className="flex-1 bg-white/5 hover:bg-white/10 text-xs py-2 rounded border border-white/5 transition-colors">Recap</button>
              </div>
              <div className="p-3 border-t border-white/10">
                <div className="bg-black/50 rounded-lg p-2 text-sm text-gray-500 flex items-center justify-between">
                  <span>Ask a question, or ⌘↵ for Assist</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/20 rounded-full blur-[120px] pointer-events-none opacity-50" />
    </section>
  );
}
