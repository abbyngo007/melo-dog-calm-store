import { Link } from 'react-router-dom'

export default function About() {
  return (
    <>
      {/* Page header */}
      <section className="py-20 border-b border-sky-100">
        <div className="max-w-4xl mx-auto px-8">
          <p className="label-xs mb-3">Our Story</p>
          <h1 className="font-serif text-4xl md:text-5xl text-slate-900 mb-5 leading-tight">
            About Melo®
          </h1>
          <p className="text-base text-slate-400 max-w-2xl leading-relaxed">
            We started Melo® because we know how heartbreaking it is to watch your dog suffer through anxiety —
            and how confusing it can be to know what actually helps.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
            <div className="bg-sky-50 border border-sky-100 rounded-3xl p-12 flex items-center justify-center">
              <div className="text-center">
                <div className="w-10 h-px bg-sky-300 mx-auto mb-4" />
                <p className="font-serif text-2xl text-sky-700 mb-2">Max</p>
                <p className="text-xs text-slate-400 italic">The anxious Labrador who started it all.</p>
              </div>
            </div>
            <div>
              <p className="label-xs mb-4">Our Story</p>
              <h2 className="font-serif text-2xl text-slate-900 mb-5 leading-tight">
                Built by dog owners, for dog owners.
              </h2>
              <div className="space-y-4 text-sm text-slate-500 leading-relaxed">
                <p>
                  Melo® was founded by Australian dog owners who had experienced the frustration of searching for effective, safe calming solutions for their own anxious dogs. After trying dozens of products and speaking with vets and behaviourists, we built the store we wished had existed.
                </p>
                <p>
                  We stock only products that we would use on our own dogs — and every product in our range has been reviewed by registered Australian veterinary professionals. No gimmicks, no false promises.
                </p>
                <p>
                  Today we've helped over 2,000 dogs and their owners find calm across Australia.
                </p>
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="mb-20">
            <p className="label-xs mb-4">What We Believe</p>
            <h2 className="font-serif text-2xl text-slate-900 mb-10">Our values</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
              {[
                { title: 'Always Natural',   desc: 'We only stock drug-free, natural solutions. No sedatives, no chemicals, no shortcuts.' },
                { title: 'Vet Reviewed',     desc: 'Every product reviewed and approved by registered Australian veterinary professionals.' },
                { title: 'Dog First',        desc: 'Every decision is based on what is genuinely best for dogs — not what looks good on a label.' },
                { title: 'Science Backed',   desc: 'We stock products with clinical evidence — like ADAPTIL and ThunderShirt.' },
                { title: 'Honest Always',    desc: "We'll always tell you if a product isn't right for your dog." },
                { title: 'Australian Owned', desc: 'Proudly Australian owned and operated, shipping nationwide from our Sydney warehouse.' },
              ].map(({ title, desc }) => (
                <div key={title} className="border border-sky-100 rounded-2xl p-5">
                  <div className="w-5 h-px bg-sky-300 mb-3" />
                  <h3 className="text-sm font-medium text-slate-900 mb-1">{title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Advisors */}
          <div className="bg-sky-50 border border-sky-100 rounded-3xl p-8 md:p-12 mb-16">
            <p className="label-xs mb-4">Expert Team</p>
            <h2 className="font-serif text-2xl text-slate-900 mb-8">Our advisors</h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {[
                { name: 'Dr. Sarah Chen',  role: 'Veterinary Advisor',       desc: 'MRCVS. 12 years in small animal practice. Specialist in anxiety & behavioural medicine.' },
                { name: 'James Porter',    role: 'Pet Behaviour Consultant', desc: 'APBC-accredited behaviourist. 8 years working with anxious and reactive dogs.' },
                { name: 'Dr. Emma Walsh',  role: 'Natural Wellness Expert',  desc: 'PhD Pharmacology. Specialist in natural supplement safety and efficacy.' },
              ].map(({ name, role, desc }) => (
                <div key={name} className="bg-white border border-sky-100 rounded-2xl p-5">
                  <div className="w-5 h-px bg-sky-300 mb-3" />
                  <h3 className="text-sm font-medium text-slate-900">{name}</h3>
                  <p className="text-xs text-sky-500 mb-2">{role}</p>
                  <p className="text-xs text-slate-400 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <h3 className="font-serif text-xl text-slate-900 mb-6">Ready to help your dog feel calmer?</h3>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/shop" className="btn-primary px-8">Shop Products</Link>
              <Link to="/bundles" className="btn-secondary px-8">View Bundles</Link>
              <Link to="/contact" className="btn-secondary px-8">Talk to Us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
