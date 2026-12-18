type Props = { zh: boolean; faqs: {question: string; answer: string}[] };

export default function Answers({ zh, faqs }: Props) {
  const origin = 'https://www.goldenbullnet.com';
  const prefix = zh ? '/zh' : '';
  const schema = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    '@id': `${origin}${prefix || '/'}#faq`,
    inLanguage: zh ? 'zh-Hant' : 'en',
    publisher: { '@id': `${origin}/#organization` },
    mainEntity: faqs.map(({question, answer}) => ({
      '@type': 'Question', name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };
  return <div className="space-y-4">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema).replace(/</g, '\u003c')}} />
    {faqs.map(({question, answer}, i) => (
      <details className="glass rounded-xl" key={question} name="faq" open={i === 0}>
        <summary className="cursor-pointer px-6 py-4 font-medium text-white marker:text-[#D4AF37]">{question}</summary>
        <p className="px-6 pb-4 text-gray-300">{answer}</p>
      </details>
    ))}
    <div className="flex flex-wrap gap-5 text-[#D4AF37] underline">
      <a href="https://www.myfxbook.com/members/GoldenBull_net/goldenbull-net/11928842">GoldenBull · Myfxbook</a>
      <a href={`${prefix}/guides/evaluate-gold-copy-trading`}>{zh ? '黃金跟單評估指南' : 'Gold copy trading checklist'}</a>
      <a href="/legal/disclaimer">{zh ? '風險披露（英文）' : 'Risk disclosure'}</a>
    </div>
  </div>;
}
