import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import GhostInput from '../components/GhostInput'
import GradientButton from '../components/GradientButton'
import { useTemplates, useCreateCard } from '../api/cards'
import { useAuthStore } from '../store/authStore'

// Fallback images shown when API returns no templates
const STATIC_TEMPLATES = [
  {
    id: 'birthday',
    name: 'Classic Birthday',
    preview_url:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBL1UPCb1MjEV9bcaRkskuR2-OtiwksNd1vqu_70bgrK9I-Z5Ez4aLJ1WzpoOIqehk5hg_TzlhGZ1UJGVnlf7__bJbf2vje333qcamkQ_ybcRFRxm8FTpOkv0avgIOm00Sv9H-o2pu3_LxHnNqkdyD0auNulAyPXQ4dUqc_kGSWbj6n69O-j7qzO6zlXb0oRWnol13oo4DSIRUpYE5g0OMEpSBcPZEgqhmvHNCPL8o30GwhqTRzk6gmKT7Rh9MTT4FMxuLiBYmBv_U',
  },
  {
    id: 'farewell',
    name: 'Warm Farewell',
    preview_url:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBBEWZIXaFC9rZN8vzAIu09luVZUfYfqgV94w_BMlBuQHalndnbzZN68J7VpWyfy4NDrXTieA9DZkn12nc-tR6yboozDb3lJKHv7JcjvQAtBoQFJfMf40GnP7Ns4DJrGJiWpR1yY4UmM-lqDA3toqMawWDj1kPHnEu9rPfvDk6V13-2SV4LLycEgdoywFlSMyFklie9m_MkH1CaxpDx8eeG2fbUl9MM6sQ0Sqrdxz7PpFOgEc8fVYkVQkVJMykzBApWjLOXhb3fTLo',
  },
  {
    id: 'wedding',
    name: 'Everlasting Union',
    preview_url:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAOCfqJ_flmtZzrwZavJeVipjiSPZngzKaJmnwHvDikrot_yM7ZGZZ7_2LxSS9l-eC5lg1Trs4dKFkrZU5i5qq8LX6G3pJKt-grc2H7qAdy0VKcXMUnL6yBlqyUHy7Teyglh_mPUvHsYrNgruZNhDJjsAUdQUCLWQTeWg3vBNvq1vXdXzxBym2GNY4ufg7WXXtKYRxK_QFHoakfmvo3Q1HeFUodnyPf555a-q4Ti_DcUhXApU_T7VOI1rUMzmtzSN4PSKbyp9Yc3sw',
  },
  {
    id: 'congrats',
    name: 'Big Milestones',
    preview_url:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDra9pyKc9bZ7IJxTZDQlPXb7aj0tpwoU4ofWXnvZLuGZktdajl2igDlj5C6m5Emhnqco5or58dOI_8w7k9GO4Aumt7_sJX0PvEMDXV-jjJPx8OoJpJt6giYw6S11rGldZ1W1heYKArA-xVPth8RXZ46ZzZZCfCkNVfj1-KtHa89w2RCgktKDCConZ7Wy9ofSgKOmzB0liGIZppjBS-1u06dD5XuPr25OOShzn25yU8tXo9OLm2azK9gk3r8esqXbKCfVSsJhDhXpA',
  },
]

const PREVIEW_IMG =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBQ7v3XzslguqoD9IyudPVTyDpO08-73PbK0Dj2yirYuPLusT1HyW8hw60sMHo_47wp6ANe0E-Ad9z0_krXDtMCEM1xqATxHe2d5mpn7dM4rKxa3hI1Pp9cLmLvney0fd9J3oeGin7Sup9d-_RHPEDqQz79cDbH-lB_lV7g1erd8tSBLKqmkPr8wI3RbCL-vKSxH7k_gf5Vvp8dZKC123Yb5f8qEPGBHW1SF2jKXA3DaBfTNYVgQvwTpMdXptpN__4J2UY5ilDMyAM'

const COLORS = [
  { value: '#71585b', tw: 'bg-[#71585b]', ring: 'ring-primary' },
  { value: '#476083', tw: 'bg-[#476083]', ring: 'ring-tertiary' },
  { value: '#785900', tw: 'bg-[#785900]', ring: 'ring-secondary' },
  { value: '#584144', tw: 'bg-[#584144]', ring: 'ring-outline' },
  { value: '#e4e2de', tw: 'bg-[#e4e2de]', ring: 'ring-outline-variant', border: true },
]

const TOTAL_STEPS = 5

export default function CardCreation() {
  const navigate = useNavigate()
  const { user, register } = useAuthStore()
  const { data: apiTemplates, isLoading } = useTemplates()
  const createCard = useCreateCard()

  const templates = (apiTemplates && apiTemplates.length > 0) ? apiTemplates : STATIC_TEMPLATES

  const [step, setStep] = useState(0)
  const [selectedTemplate, setSelectedTemplate] = useState('')
  const [coverHeadline, setCoverHeadline] = useState('Happy Birthday, Jamie!')
  const [selectedColor, setSelectedColor] = useState('#71585b')
  const [selectedFont, setSelectedFont] = useState<'playfair' | 'nunito'>('playfair')
  const [recipientName, setRecipientName] = useState('')
  const [deliveryDate, setDeliveryDate] = useState('')
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const selectedTpl = templates.find((t) => t.id === selectedTemplate)
  const currentStep = step === 0 ? 1 : 4
  const progressPct = (currentStep / TOTAL_STEPS) * 100

  const handleCreate = async () => {
    setError('')
    try {
      if (!user) await register(email, name, password)
      const card = await createCard.mutateAsync({
        recipient_name: recipientName,
        template: selectedTemplate,
        delivery_date: new Date(deliveryDate).toISOString(),
      })
      navigate(`/checkout/${card.id}`)
    } catch {
      setError('Something went wrong. Please try again.')
    }
  }

  return (
    <div className="bg-surface min-h-screen font-body text-on-surface antialiased">

      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 bg-[#fbf9f5]/80 backdrop-blur-md shadow-[0_20px_40px_rgba(113,88,91,0.06)]">
        <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
          <Link to="/" className="text-2xl font-headline font-bold text-primary no-underline">HeartSend</Link>
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-primary/60 font-headline text-lg tracking-tight hover:text-primary transition-all duration-300 no-underline">My Cards</Link>
            <span className="text-primary font-headline text-lg tracking-tight border-b-2 border-primary pb-1">Create New</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-primary bg-transparent border-none cursor-pointer">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <button className="p-2 text-primary bg-transparent border-none cursor-pointer">
              <span className="material-symbols-outlined">account_circle</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-12 px-6 max-w-7xl mx-auto">

        {/* Progress stepper */}
        <div className="mb-12 max-w-2xl mx-auto">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs font-label font-bold uppercase tracking-widest text-primary">
              Step {currentStep} of {TOTAL_STEPS}
            </span>
            <span className="text-xs font-label uppercase tracking-widest text-outline">
              {step === 0 ? 'Pick a Template' : 'Card Details'}
            </span>
          </div>
          <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-primary-container rounded-full transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* ── Left panel ── */}
          <div className="lg:col-span-7 space-y-12">

            {step === 0 && (
              <>
                <header>
                  <h1 className="font-headline text-4xl text-primary mb-2">Choose your foundation.</h1>
                  <p className="text-on-surface-variant font-light">Every great message starts with the perfect aesthetic. Select a theme to begin.</p>
                </header>

                {/* Template grid */}
                <section>
                  <h2 className="text-xs font-label uppercase tracking-widest text-outline mb-6">Available Templates</h2>
                  {isLoading ? (
                    <div className="grid grid-cols-2 gap-6">
                      {[0, 1, 2, 3].map(i => (
                        <div key={i} className="aspect-[3/4] rounded-[2rem] bg-surface-container animate-pulse" />
                      ))}
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-6">
                      {templates.map((t) => {
                        const isSelected = selectedTemplate === t.id
                        return (
                          <div key={t.id} className="group cursor-pointer" onClick={() => setSelectedTemplate(t.id)}>
                            <div className={[
                              'relative aspect-[3/4] rounded-[2rem] overflow-hidden mb-3 transition-transform duration-300 group-hover:scale-[1.02]',
                              !isSelected && 'bg-surface-container',
                            ].join(' ')}>
                              <img
                                className={[
                                  'w-full h-full object-cover transition-opacity',
                                  isSelected ? 'opacity-100' : 'opacity-80 group-hover:opacity-100',
                                ].join(' ')}
                                src={t.preview_url}
                                alt={t.name}
                              />
                              {isSelected && (
                                <>
                                  <div className="absolute inset-0 ring-2 ring-primary rounded-[2rem]" />
                                  <div className="absolute top-3 right-3 bg-primary text-on-primary rounded-full p-1">
                                    <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
                                  </div>
                                </>
                              )}
                            </div>
                            <p className={[
                              'font-medium text-center transition-colors',
                              isSelected ? 'text-primary' : 'text-on-surface-variant group-hover:text-primary',
                            ].join(' ')}>
                              {t.name}
                            </p>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </section>

                {/* Customization */}
                <section className="space-y-8 bg-surface-container-low p-8 rounded-[2rem]">

                  {/* Cover headline */}
                  <div className="space-y-3">
                    <label className="text-xs font-label uppercase tracking-widest text-outline block">Cover Headline</label>
                    <input
                      type="text"
                      value={coverHeadline}
                      onChange={e => setCoverHeadline(e.target.value)}
                      className="w-full bg-surface-container-lowest focus:ring-1 focus:ring-primary/20 rounded-[1rem] py-4 px-6 text-xl font-headline text-primary border-none outline-none"
                    />
                  </div>

                  {/* Color story */}
                  <div className="space-y-4">
                    <label className="text-xs font-label uppercase tracking-widest text-outline block">Color Story</label>
                    <div className="flex gap-4">
                      {COLORS.map(c => (
                        <button
                          key={c.value}
                          onClick={() => setSelectedColor(c.value)}
                          className={[
                            'w-10 h-10 rounded-full transition-all border-none cursor-pointer',
                            c.tw,
                            c.border ? 'border border-outline-variant' : '',
                            selectedColor === c.value
                              ? `ring-2 ring-offset-2 ${c.ring}`
                              : `hover:ring-2 hover:ring-offset-2 hover:${c.ring}`,
                          ].join(' ')}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Typography */}
                  <div className="space-y-4">
                    <label className="text-xs font-label uppercase tracking-widest text-outline block">Typography Style</label>
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        onClick={() => setSelectedFont('playfair')}
                        className={[
                          'flex items-center justify-between p-4 rounded-[1rem] transition-all border-none cursor-pointer',
                          selectedFont === 'playfair'
                            ? 'bg-surface-container-highest border border-primary/20'
                            : 'bg-surface-container-lowest hover:bg-surface-container-high',
                        ].join(' ')}
                      >
                        <span className="font-playfair text-lg text-on-surface">Playfair Display</span>
                        <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: selectedFont === 'playfair' ? "'FILL' 1" : "'FILL' 0" }}>
                          {selectedFont === 'playfair' ? 'radio_button_checked' : 'radio_button_unchecked'}
                        </span>
                      </button>
                      <button
                        onClick={() => setSelectedFont('nunito')}
                        className={[
                          'flex items-center justify-between p-4 rounded-[1rem] transition-all border-none cursor-pointer',
                          selectedFont === 'nunito'
                            ? 'bg-surface-container-highest border border-primary/20'
                            : 'bg-surface-container-lowest hover:bg-surface-container-high',
                        ].join(' ')}
                      >
                        <span className="font-nunito text-lg text-on-surface">Nunito</span>
                        <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: selectedFont === 'nunito' ? "'FILL' 1" : "'FILL' 0" }}>
                          {selectedFont === 'nunito' ? 'radio_button_checked' : 'radio_button_unchecked'}
                        </span>
                      </button>
                    </div>
                  </div>
                </section>

                {/* CTA */}
                <div className="flex justify-end pt-4">
                  <button
                    onClick={() => selectedTemplate && setStep(1)}
                    disabled={!selectedTemplate}
                    className="group flex items-center gap-3 bg-gradient-to-br from-primary to-primary-fixed-dim text-on-primary px-10 py-5 rounded-full font-bold shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed border-none cursor-pointer"
                  >
                    <span>Next: Add Details</span>
                    <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  </button>
                </div>
              </>
            )}

            {step === 1 && (
              <>
                <header>
                  <button
                    onClick={() => setStep(0)}
                    className="flex items-center gap-1 text-sm text-tertiary mb-6 bg-transparent border-none cursor-pointer hover:text-primary transition-colors"
                  >
                    <span className="material-symbols-outlined text-sm">arrow_back</span>
                    Back to template
                  </button>
                  <h1 className="font-headline text-4xl text-primary mb-2">Card details.</h1>
                  <p className="text-on-surface-variant font-light">Tell us who this card is for and when to deliver it.</p>
                </header>

                <section className="space-y-6 bg-surface-container-low p-8 rounded-[2rem]">
                  <GhostInput
                    label="Recipient's Name"
                    value={recipientName}
                    onChange={e => setRecipientName(e.target.value)}
                    placeholder="e.g. Sarah Chen"
                  />
                  <GhostInput
                    label="Delivery Date"
                    type="date"
                    value={deliveryDate}
                    onChange={e => setDeliveryDate(e.target.value)}
                  />

                  {!user && (
                    <>
                      <div className="h-px bg-outline-variant/30" />
                      <p className="text-xs text-on-surface-variant">Create your account to manage this card</p>
                      <GhostInput label="Your Email" type="email" value={email} onChange={e => setEmail(e.target.value)} />
                      <GhostInput label="Your Name" value={name} onChange={e => setName(e.target.value)} />
                      <GhostInput label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
                    </>
                  )}

                  {error && (
                    <p className="text-error text-sm flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">error</span>
                      {error}
                    </p>
                  )}
                </section>

                <div className="flex justify-end pt-4">
                  <button
                    onClick={handleCreate}
                    disabled={!recipientName || !deliveryDate || createCard.isPending}
                    className="group flex items-center gap-3 bg-gradient-to-br from-primary to-primary-fixed-dim text-on-primary px-10 py-5 rounded-full font-bold shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed border-none cursor-pointer"
                  >
                    <span>{createCard.isPending ? 'Creating…' : 'Continue to Payment'}</span>
                    <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  </button>
                </div>
              </>
            )}
          </div>

          {/* ── Right panel: Live Preview ── */}
          <div className="lg:col-span-5 sticky top-32">
            <div className="relative bg-surface-container-highest p-12 rounded-[2rem] shadow-[0_20px_40px_rgba(113,88,91,0.06)] overflow-hidden">

              {/* Preview label */}
              <div className="absolute top-4 left-6 flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>visibility</span>
                <span className="text-[10px] font-label uppercase tracking-[0.2em] text-primary">Live Preview</span>
              </div>

              {/* Card mockup */}
              <div className="aspect-[3/4] bg-white rounded-sm shadow-2xl overflow-hidden relative">
                {/* Top image */}
                <div className="h-1/2 w-full relative">
                  <img
                    className="w-full h-full object-cover"
                    src={selectedTpl?.preview_url ?? PREVIEW_IMG}
                    alt="Card preview"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                </div>

                {/* Card text */}
                <div className="absolute inset-x-0 bottom-12 px-8 text-center flex flex-col items-center">
                  <div className="w-12 h-1 bg-primary mb-6 rounded-full opacity-30" />
                  <h3
                    className="text-4xl text-primary leading-tight mb-4"
                    style={{ fontFamily: selectedFont === 'playfair' ? 'Playfair Display, serif' : 'Nunito, sans-serif' }}
                  >
                    {coverHeadline || 'Your headline here'}
                  </h3>
                  <p className="font-body text-sm text-outline tracking-widest uppercase">
                    {recipientName ? `For ${recipientName}` : 'May your day be as bright as your smile.'}
                  </p>
                </div>

                {/* Left shadow */}
                <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-black/5 to-transparent pointer-events-none" />
              </div>

              {/* Pagination dots */}
              <div className="mt-8 flex justify-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <div className="w-2 h-2 rounded-full bg-primary/20" />
                <div className="w-2 h-2 rounded-full bg-primary/20" />
              </div>
              <p className="text-center mt-6 text-sm text-on-surface-variant italic">
                "A digital card that feels like a physical keepsake."
              </p>
            </div>

            {/* Tips */}
            <div className="mt-8 p-6 bg-tertiary-container/30 rounded-[1.5rem] flex gap-4 items-start">
              <span className="material-symbols-outlined text-tertiary shrink-0">lightbulb</span>
              <div>
                <h4 className="font-bold text-tertiary text-sm mb-1">Pro Tip</h4>
                <p className="text-on-tertiary-container text-xs leading-relaxed">
                  Collaborative mode is on! You can invite friends to sign this card after completing setup.
                </p>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-12 px-8 bg-[#f5f3ef]">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 max-w-7xl mx-auto">
          <div className="font-headline text-xl font-semibold text-primary">HeartSend</div>
          <div className="flex flex-wrap justify-center gap-8">
            {['How it Works', 'Features', 'Privacy Policy', 'Support'].map(l => (
              <a key={l} href="#" className="text-sm tracking-wide uppercase text-primary/70 hover:opacity-80 transition-opacity no-underline">{l}</a>
            ))}
          </div>
          <div className="text-sm tracking-wide uppercase text-primary/70">© 2024 HeartSend.</div>
        </div>
      </footer>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center pb-6 pt-2 px-4 bg-[#fbf9f5]/90 backdrop-blur-xl shadow-[0_-10px_30px_rgba(113,88,91,0.08)] z-50 rounded-t-[2rem]">
        <Link to="/" className="flex flex-col items-center text-primary/50 p-3 no-underline">
          <span className="material-symbols-outlined">home</span>
          <span className="text-[10px] font-medium tracking-wider uppercase">Home</span>
        </Link>
        <div className="flex flex-col items-center bg-primary-container text-primary rounded-full p-3 scale-110">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>add_circle</span>
          <span className="text-[10px] font-medium tracking-wider uppercase">Create</span>
        </div>
        <div className="flex flex-col items-center text-primary/50 p-3">
          <span className="material-symbols-outlined">drafts</span>
          <span className="text-[10px] font-medium tracking-wider uppercase">Drafts</span>
        </div>
        <div className="flex flex-col items-center text-primary/50 p-3">
          <span className="material-symbols-outlined">person</span>
          <span className="text-[10px] font-medium tracking-wider uppercase">Account</span>
        </div>
      </nav>

    </div>
  )
}
