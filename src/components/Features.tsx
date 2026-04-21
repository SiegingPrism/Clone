export function Features() {
  return (
    <section className="py-24 sm:py-32 bg-black" id="undetectability">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-medium mb-4 text-white">How Cluely helps during a meeting</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
          <div>
            <h3 className="text-2xl font-medium mb-4">Cluely listens in to the conversation</h3>
            <p className="text-gray-400 text-lg">
              It picks up the context of your meeting in real time, so it can help when you need it.
            </p>
          </div>
          <div className="bg-[#111] rounded-2xl p-6 border border-white/5 relative overflow-hidden">
            <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              Recording 00:00
            </div>
            <div className="space-y-4">
               {/* Transcipt mock */}
               <div className="flex gap-3 opacity-50">
                 <div className="w-8 h-8 rounded-full bg-blue-500/20 shrink-0"></div>
                 <div>
                   <div className="text-sm font-medium mb-1">Speaker 1</div>
                   <div className="text-sm text-gray-400">So, what&apos;s the plan for Q3?</div>
                 </div>
               </div>
               <div className="flex gap-3">
                 <div className="w-8 h-8 rounded-full bg-purple-500/20 shrink-0"></div>
                 <div>
                   <div className="text-sm font-medium mb-1">You</div>
                   <div className="text-sm text-gray-300">I think we should focus on...</div>
                 </div>
               </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center mb-32 md:grid-cols-[1fr_1fr] md:flex-row-reverse">
          <div className="md:order-2">
            <h3 className="text-2xl font-medium mb-4">When you need help, Cluely assists you instantly</h3>
            <p className="text-gray-400 text-lg">
              Hit Cmd/Ctrl + Enter and Cluely helps you with AI in the moment.
            </p>
          </div>
          <div className="md:order-1 bg-[#111] rounded-2xl p-6 border border-white/5 relative">
            <div className="absolute -right-4 -top-4 bg-blue-500 text-white text-xs px-3 py-1 rounded-full font-medium">Assist</div>
            <div className="text-sm text-gray-300 leading-relaxed mb-4">
              Cluely is an AI meeting assistant that listens in real time, understands what&apos;s being said, and gives you instant answers, notes, and next steps, all while staying completely undetectable on your screen.
            </div>
            <div className="bg-black/50 rounded-lg p-3 text-sm text-gray-500 border border-white/5 flex items-center gap-2">
               <span className="text-white">⌘↵</span> for Assist
            </div>
          </div>
        </div>

        <div className="text-center mb-16 pt-16 border-t border-white/10">
          <h2 className="text-3xl sm:text-4xl font-medium mb-4 text-white">Instant meeting notes</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            The easiest way to get beautiful, shareable meeting notes.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-32">
          {/* Notes placeholders */}
          <div className="bg-[#111] aspect-[9/16] rounded-2xl border border-white/5 flex items-center justify-center text-gray-500 text-sm">
            Mobile Notes
          </div>
          <div className="bg-[#111] aspect-square md:aspect-auto rounded-2xl border border-white/5 flex items-center justify-center text-gray-500 text-sm">
            Tablet Notes
          </div>
          <div className="bg-[#111] aspect-video md:aspect-auto rounded-2xl border border-white/5 flex items-center justify-center text-gray-500 text-sm">
            Desktop Notes
          </div>
        </div>

        <div className="text-center mb-16 pt-16 border-t border-white/10">
          <h2 className="text-3xl sm:text-4xl font-medium mb-4 text-white">Undetectable in every way</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Suite of features to use Cluely without a trace.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-[#111] p-8 rounded-2xl border border-white/5">
            <h3 className="text-xl font-medium mb-3 text-white">Doesn&apos;t join meetings</h3>
            <p className="text-gray-400 text-sm">Cluely never joins your meetings, so there are no bots and no extra people on the guest list.</p>
            <div className="mt-6 p-4 bg-black/50 rounded-xl border border-white/5">
              <div className="text-xs text-green-500 mb-2 font-medium">No bots detected</div>
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-gray-800 border-2 border-black"></div>
                <div className="w-8 h-8 rounded-full bg-gray-700 border-2 border-black"></div>
                <div className="w-8 h-8 rounded-full bg-gray-600 border-2 border-black"></div>
              </div>
            </div>
          </div>
          <div className="bg-[#111] p-8 rounded-2xl border border-white/5">
            <h3 className="text-xl font-medium mb-3 text-white">Invisible to screen share</h3>
            <p className="text-gray-400 text-sm">Cluely never shows up in shared screens, recordings, or external meeting tools.</p>
            <div className="mt-6 flex gap-2">
               <div className="flex-1 h-20 bg-black/50 rounded border border-white/5 flex flex-col items-center justify-center gap-1">
                 <div className="w-4 h-4 text-red-500">🚫</div>
                 <span className="text-[10px] text-gray-500">Invisible</span>
               </div>
               <div className="flex-1 h-20 bg-blue-500/10 rounded border border-blue-500/20 flex flex-col items-center justify-center gap-1">
                 <div className="w-4 h-4 text-blue-500">👁</div>
                 <span className="text-[10px] text-blue-400">Visible to you</span>
               </div>
            </div>
          </div>
          <div className="bg-[#111] p-8 rounded-2xl border border-white/5">
            <h3 className="text-xl font-medium mb-3 text-white">Follows your eyes</h3>
            <p className="text-gray-400 text-sm">Cluely window is fully moveable so you can position it exactly where you&apos;re looking.</p>
            <div className="mt-6 h-20 bg-black/50 rounded-xl border border-white/5 relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white/10 rounded cursor-move flex items-center justify-center">
                <span className="text-white text-xs">✥</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
           <p className="text-sm text-gray-400 mb-6">Compatible with every tool</p>
           <div className="flex flex-wrap justify-center gap-8 opacity-50 grayscale hover:grayscale-0 transition-all">
             <span className="font-medium">Zoom</span>
             <span className="font-medium">Slack</span>
             <span className="font-medium">Webex</span>
             <span className="font-medium">Microsoft Teams</span>
             <span className="font-medium">Google Meet</span>
           </div>
        </div>
      </div>
    </section>
  );
}
