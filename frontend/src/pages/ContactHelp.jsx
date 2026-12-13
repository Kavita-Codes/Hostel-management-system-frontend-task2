import { useState } from 'react'
import { Phone, Mail, MapPin, Send } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Card from '../components/Card'

const faqs = [
  { q: 'What are the hostel timings?', a: 'The gate opens at 6 AM and closes at 10 PM.' },
  { q: 'How do I pay the fee?', a: 'You can pay by UPI, card, or cash at the hostel reception.' },
  { q: 'How can I change my room?', a: 'Request the warden. Your room will be changed based on availability.' },
  { q: 'I forgot the WiFi password. What should I do?', a: 'Get the new WiFi password from the reception or the IT desk.' },
]

export default function ContactHelp() {
  const [openIndex, setOpenIndex] = useState(null)

  const handleSend = (e) => {
    e.preventDefault()
  }

  const inputClass =
    'w-full mt-1 px-3 py-2 rounded-lg bg-transparent border border-black/10 outline-none focus:border-violet-600'

  return (
    <div>
      <PageHeader title="Contact & Help" subtitle="Reach out to us for any help" />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg grid place-items-center bg-violet-500/15 text-violet-600">
              <Phone size={20} />
            </div>
            <div>
              <p className="text-sm text-black/60">Phone</p>
              <p className="font-semibold">+91 98765 43210</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg grid place-items-center bg-violet-500/15 text-violet-600">
              <Mail size={20} />
            </div>
            <div>
              <p className="text-sm text-black/60">Email</p>
              <p className="font-semibold">support@merahostel.com</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg grid place-items-center bg-violet-500/15 text-violet-600">
              <MapPin size={20} />
            </div>
            <div>
              <p className="text-sm text-black/60">Address</p>
              <p className="font-semibold">Hostel Office, Main Road Campus</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
        <Card title="FAQs">
          <ul className="divide-y divide-black/5">
            {faqs.map((f, i) => (
              <li key={i} className="py-3">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between text-left gap-3"
                >
                  <span className="text-sm font-medium">{f.q}</span>
                  <span className="text-violet-600">{openIndex === i ? '−' : '+'}</span>
                </button>
                {openIndex === i && (
                  <p className="text-sm text-black/60 mt-2">{f.a}</p>
                )}
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Send Message">
          <form onSubmit={handleSend} className="space-y-3">
            <div>
              <label className="text-sm text-black/60">Name</label>
              <input className={inputClass} required />
            </div>
            <div>
              <label className="text-sm text-black/60">Email</label>
              <input type="email" className={inputClass} required />
            </div>
            <div>
              <label className="text-sm text-black/60">Message</label>
              <textarea rows={4} className={inputClass} required />
            </div>
            <button type="submit" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-medium">
              <Send size={16} /> Send
            </button>
          </form>
        </Card>
      </div>
    </div>
  )
}
