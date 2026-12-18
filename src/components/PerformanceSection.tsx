import MyfxbookWidget from './MyfxbookWidget';

export default function PerformanceSection() {
  return (
    <section id="performance" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Trading <span className="text-gradient-gold">Performance</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Check the latest update and verification status on Myfxbook. Past performance does not guarantee future results.
            Past performance does not guarantee future results.
          </p>
        </div>

        <div className="glass rounded-2xl p-4 sm:p-8 mb-12">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#D4AF37]/20 mb-4">
              <svg className="w-8 h-8 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Myfxbook account statistics</h3>
            <p className="text-gray-400 mb-6">
              GoldenBull XAUUSD performance chart provided by Myfxbook
            </p>

            <MyfxbookWidget
              alt="GoldenBull XAUUSD gain and equity chart from Myfxbook"
              unavailable="The chart could not be loaded. You can still open the Myfxbook profile below."
              linkLabel="View Full Stats on Myfxbook →"
            />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="glass rounded-xl p-6 text-center hover-lift">
            <div className="text-2xl font-bold text-gradient-gold mb-1">XAUUSD</div>
            <div className="text-gray-400 text-sm">Trading Pair</div>
          </div>
          <div className="glass rounded-xl p-6 text-center hover-lift">
            <div className="text-2xl font-bold text-gradient-gold mb-1">Gold</div>
            <div className="text-gray-400 text-sm">Asset Class</div>
          </div>
          <div className="glass rounded-xl p-6 text-center hover-lift">
            <div className="text-2xl font-bold text-gradient-gold mb-1">24/5</div>
            <div className="text-gray-400 text-sm">Market Hours</div>
          </div>
          <div className="glass rounded-xl p-6 text-center hover-lift">
            <div className="text-2xl font-bold text-gradient-gold mb-1">History</div>
            <div className="text-gray-400 text-sm">By Myfxbook</div>
          </div>
        </div>

        {/* Risk Disclaimer */}
        <div className="mt-8 p-4 border border-[#D4AF37]/20 rounded-lg bg-[#D4AF37]/5">
          <p className="text-xs text-gray-400 text-center">
            ⚠️ <strong>Risk Warning:</strong> Trading CFDs involves significant risk of loss.
            Past performance is not indicative of future results. Only trade with capital you can afford to lose.
          </p>
        </div>
      </div>
    </section>
  );
}
