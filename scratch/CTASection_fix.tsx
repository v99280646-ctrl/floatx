function CTASection() {
  const [countryCode, setCountryCode] = useState("+91");

  return (
    <section className="bg-background py-24 sm:py-32 -mt-px relative z-10">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-8">
        <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-white p-8 sm:p-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-12 shadow-2xl border border-gray-100">
          {/* Subtle background glow inside card */}
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[600px] h-[600px] bg-[#00e59b]/10 rounded-full blur-[120px] pointer-events-none"></div>
          
          <div className="max-w-2xl relative z-10">
            <h3 className="text-xs font-bold tracking-widest uppercase text-[#00e59b] mb-5">
              Ready to Transform
            </h3>
            <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-[44px] leading-tight mb-6">
              Ready to transform your business?
            </h2>
            <p className="text-lg leading-8 text-gray-600 mb-0 max-w-xl">
              Join thousands of businesses already using FloatX to connect with customers and grow faster.
            </p>
          </div>
          
          <div className="w-full max-w-md relative z-10">
            <form className="space-y-4 rounded-3xl bg-gray-50/50 p-6 sm:p-8 border border-gray-100 backdrop-blur-sm" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <Label htmlFor="cta-name" className="text-[13px] font-bold text-gray-700">Full Name</Label>
                <Input id="cta-name" placeholder="Enter your name" className="h-12 border-gray-200 focus-visible:ring-[#00e59b]/20 focus-visible:border-[#00e59b]" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cta-phone" className="text-[13px] font-bold text-gray-700">WhatsApp Number</Label>
                <div className="flex gap-2">
                  <Select value={countryCode} onValueChange={setCountryCode}>
                    <SelectTrigger className="h-12 w-[100px] shrink-0 border-gray-200 focus:ring-[#00e59b]/20">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="+91">IN +91</SelectItem>
                      <SelectItem value="+1">US +1</SelectItem>
                      <SelectItem value="+44">UK +44</SelectItem>
                      <SelectItem value="+971">AE +971</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input id="cta-phone" placeholder="94955 26096" className="h-12 flex-1 border-gray-200 focus-visible:ring-[#00e59b]/20 focus-visible:border-[#00e59b]" />
                </div>
              </div>
              <Button type="submit" className="w-full h-14 mt-4 rounded-xl bg-gradient-to-r from-[#00e59b] to-[#00d2ff] text-[15px] font-bold text-white hover:opacity-90 shadow-lg transition-all">
                Get Started Now <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
