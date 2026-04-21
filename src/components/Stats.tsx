export function Stats() {
  return (
    <section className="py-24 border-t border-white/10 bg-black/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-medium mb-4 text-white">Real-time transcription</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          <div className="text-center">
            <div className="text-5xl font-medium text-white mb-4">12+</div>
            <h3 className="text-xl font-medium mb-2 text-white">Languages</h3>
            <p className="text-gray-400 text-sm">We support over 12 different languages, including English, Chinese, Spanish, and more.</p>
          </div>
          <div className="text-center">
            <div className="text-5xl font-medium text-white mb-4">300ms</div>
            <h3 className="text-xl font-medium mb-2 text-white">Response time</h3>
            <p className="text-gray-400 text-sm">We have the fastest live transcription available. Test us against any other competitor.</p>
          </div>
          <div className="text-center">
            <div className="text-5xl font-medium text-white mb-4">95%</div>
            <h3 className="text-xl font-medium mb-2 text-white">Transcription accuracy</h3>
            <p className="text-gray-400 text-sm">Trusted by many teams for reliable transcription. All processed with industry-leading accuracy.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
