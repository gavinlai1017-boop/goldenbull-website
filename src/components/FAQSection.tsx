import Answers from "@/components/Answers";

const faqs = [
  {
    "question": "What does GoldenBull offer?",
    "answer": "GoldenBull publishes XAUUSD (gold versus US dollar) trading signals for copy trading. A linked account can mirror trades, but execution prices and returns can differ. Leveraged CFDs can cause substantial losses."
  },
  {
    "question": "How do I get started?",
    "answer": "GoldenBull lists its Telegram channel, registration bot and Pepperstone account setup in the steps above. Check local availability, fees and copying permissions before connecting an account."
  },
  {
    "question": "What is XAUUSD?",
    "answer": "XAUUSD quotes gold in US dollars per troy ounce. Trading a gold CFD gives exposure to price changes without taking delivery of physical gold."
  },
  {
    "question": "Why might my returns differ?",
    "answer": "Spreads, commissions, overnight financing, slippage and position sizing can change the result of a copied trade."
  },
  {
    "question": "Is there a minimum deposit?",
    "answer": "Check the current requirements for your broker, account type and copy service. A minimum deposit does not establish how much loss you can bear."
  },
  {
    "question": "What does a 20% drawdown mean?",
    "answer": "If equity falls from a peak of $1,000 to $800 without deposits or withdrawals, the drawdown is 20%. This example is illustrative, not a GoldenBull result or a limit on future losses."
  },
  {
    "question": "Where can I check GoldenBull’s trading history?",
    "answer": "Open the GoldenBull Myfxbook profile below. Check the last update, account type, visible history and verification indicators. A chart alone cannot confirm a complete record or guarantee returns."
  },
  {
    "question": "Does stopping copying close open trades?",
    "answer": "Do not assume that pausing new trades closes existing positions. Check the platform’s stop options and review open positions directly in your account."
  }
];

export default function FAQSection() {
  return (
    <section id="faq" className="py-20 bg-[#16213E]/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Frequently Asked <span className="text-gradient-gold">Questions</span>
          </h2>
          <p className="text-gray-400">
            Got questions? We&apos;ve got answers. If you don&apos;t find what you&apos;re looking for,
            feel free to reach out on Telegram.
          </p>
        </div>

        <Answers zh={false} faqs={faqs} />

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-400 mb-4">Still have questions?</p>
          <a
            href="https://t.me/+O1xxXRNe1e1jMGNl"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center space-x-2"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
            </svg>
            <span>Ask on Telegram</span>
          </a>
        </div>
      </div>
    </section>
  );
}
