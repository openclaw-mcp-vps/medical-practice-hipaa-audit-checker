export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">

      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 py-24 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6">
          Healthcare Compliance
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Audit Your Medical Practice for{' '}
          <span className="text-[#58a6ff]">HIPAA Compliance Gaps</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-10 max-w-xl mx-auto">
          Connect your practice management system, scan workflows for violations, and receive a detailed compliance report with step-by-step remediation plans — in minutes.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
        >
          Start Compliance Audit — $19/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. No setup fees.</p>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-3 mt-12">
          {['PHI Access Scanning','Risk Assessment Reports','Remediation Checklists','Audit Trail Logs','BAA Tracking','Staff Training Gaps'].map(f => (
            <span key={f} className="bg-[#161b22] border border-[#30363d] text-[#c9d1d9] text-sm px-4 py-2 rounded-full">{f}</span>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-24">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center">
          <h2 className="text-xl font-bold text-white mb-1">Pro Plan</h2>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to stay HIPAA compliant</p>
          <div className="text-5xl font-extrabold text-white mb-1">$19<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-8">Per practice location</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited compliance scans',
              'Full HIPAA rule engine (164.308–164.530)',
              'PDF compliance reports',
              'Remediation action plans',
              'Business Associate Agreement tracker',
              'Email alerts for new violations',
              'Priority support'
            ].map(item => (
              <li key={item} className="flex items-start gap-3 text-sm">
                <span className="text-[#58a6ff] mt-0.5">&#10003;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="border-b border-[#30363d] pb-6">
            <h3 className="font-semibold text-white mb-2">How does the HIPAA audit scanner work?</h3>
            <p className="text-[#8b949e] text-sm">You connect your practice management system via API. Our rule engine evaluates your data handling workflows against all HIPAA Privacy, Security, and Breach Notification rules, then generates a prioritized report of gaps and fixes.</p>
          </div>
          <div className="border-b border-[#30363d] pb-6">
            <h3 className="font-semibold text-white mb-2">Is my patient data safe during the scan?</h3>
            <p className="text-[#8b949e] text-sm">Yes. We analyze metadata and configuration — we never store or transmit PHI. All connections are encrypted in transit and we sign a Business Associate Agreement with every customer.</p>
          </div>
          <div className="pb-6">
            <h3 className="font-semibold text-white mb-2">Can I cancel my subscription at any time?</h3>
            <p className="text-[#8b949e] text-sm">Absolutely. Cancel from your billing dashboard with one click. You keep access until the end of your billing period with no cancellation fees.</p>
          </div>
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs pb-10">
        &copy; {new Date().getFullYear()} HIPAA Audit Checker. Not a substitute for legal counsel.
      </footer>
    </main>
  )
}
