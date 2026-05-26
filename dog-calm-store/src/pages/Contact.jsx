import { useState } from 'react'

export default function Contact() {
  const [form, setForm]         = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors]     = useState({})

  const update = field => e => setForm(f => ({ ...f, [field]: e.target.value }))

  const validate = () => {
    const e = {}
    if (!form.name.trim())    e.name    = 'Please enter your name'
    if (!form.email.trim())   e.email   = 'Please enter your email'
    if (!form.message.trim()) e.message = 'Please enter your message'
    return e
  }

  const handleSubmit = e => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSubmitted(true)
  }

  return (
    <>
      <section className="py-16 border-b border-sky-100 bg-white">
        <div className="max-w-3xl mx-auto px-8">
          <p className="label-xs mb-3">Get in Touch</p>
          <h1 className="font-serif text-4xl md:text-5xl text-slate-900 leading-tight mb-2">Contact us</h1>
          <p className="text-base text-slate-400 leading-relaxed">
            Our team are here to help — whether you need product advice, have a question, or want to share a success story.
          </p>
        </div>
      </section>

      <section className="py-12 pb-24 bg-white">
        <div className="max-w-5xl mx-auto px-8">
          <div className="grid md:grid-cols-5 gap-12">

            {/* Info sidebar */}
            <div className="md:col-span-2 space-y-4">
              {[
                { title: 'Email', lines: ['hello@melopet.com.au', 'We reply within 24 hours'] },
                { title: 'Phone', lines: ['+61 1800 123 456', 'Mon–Fri 9am–5pm AEST'] },
                { title: 'Live Chat', lines: ['Available on our website', 'Mon–Sun 9am–7pm AEST'] },
              ].map(({ title, lines }) => (
                <div key={title} className="flex gap-4 p-5 border border-sky-100 rounded-2xl">
                  <div className="w-5 h-px bg-sky-300 mt-1.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-slate-900 mb-1">{title}</p>
                    {lines.map(l => <p key={l} className="text-xs text-slate-400">{l}</p>)}
                  </div>
                </div>
              ))}

              <div className="p-5 border border-sky-100 rounded-2xl bg-sky-50">
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong className="text-slate-600">Veterinary emergencies:</strong> If your dog is in distress, please contact your vet directly. We are not able to provide veterinary advice.
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="md:col-span-3">
              {submitted ? (
                <div className="border border-sky-100 rounded-3xl p-12 text-center bg-sky-50">
                  <div className="w-10 h-px bg-sky-300 mx-auto mb-5" />
                  <h2 className="font-serif text-2xl text-slate-900 mb-3">Message sent</h2>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Thanks, {form.name}. We'll get back to you at {form.email} within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 border border-sky-100 rounded-3xl p-6 md:p-8">
                  <h2 className="text-sm font-medium text-slate-900 mb-4">Send us a message</h2>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Your Name" value={form.name} onChange={update('name')} error={errors.name} placeholder="Your name" />
                    <Field label="Email" type="email" value={form.email} onChange={update('email')} error={errors.email} placeholder="your@email.com" />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">Subject</label>
                    <select
                      value={form.subject}
                      onChange={update('subject')}
                      className="w-full px-4 py-3 rounded-xl border border-sky-200 bg-white text-sm text-slate-700 focus:outline-none focus:border-sky-400 transition-colors"
                    >
                      <option value="">Select a topic…</option>
                      <option value="product-advice">Product advice for my dog</option>
                      <option value="order">Order query</option>
                      <option value="return">Returns &amp; refunds</option>
                      <option value="general">General enquiry</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">Message</label>
                    <textarea
                      value={form.message}
                      onChange={update('message')}
                      rows={5}
                      placeholder="Tell us about your dog and how we can help…"
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-700 placeholder-slate-300 focus:outline-none resize-none transition-colors ${
                        errors.message ? 'border-red-300' : 'border-sky-200 focus:border-sky-400'
                      }`}
                    />
                    {errors.message && <p className="text-xs text-red-400 mt-1">{errors.message}</p>}
                  </div>

                  <button type="submit" className="btn-primary w-full py-3.5 text-sm">
                    Send Message
                  </button>

                  <p className="text-xs text-slate-300 text-center">
                    We respond to all messages within 24 hours, Monday to Sunday.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function Field({ label, type = 'text', value, onChange, error, placeholder }) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-700 mb-1.5">{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-700 placeholder-slate-300 focus:outline-none transition-colors ${
          error ? 'border-red-300' : 'border-sky-200 focus:border-sky-400'
        }`}
      />
      {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
    </div>
  )
}
