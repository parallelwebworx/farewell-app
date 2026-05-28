import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { useState } from 'react'
import GradientButton from '../components/GradientButton'

const HERO_IMG =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBUOT2E1JJJZj2QdxmT0b9ZMg5G3ljtBFMuG9STB8uWt6nFj9lRmuMABKKcK8GSLH2VSly434zDchHKEo-8xtse-9vV-FqrMRZfnDmTJOvQanZwhBvuAHytbuiEpbHYh-6z2GsB7fY38rGhY_EfXL1ImefLGkEwCozDEALv9BIJfPgCGevWzOh6YHF1zxC7cJPW9B67JznLuuxsPDLzVIjiVrouf8bSeqrq3KAE97vUmrgQ6CzdbrKIu-N7uMCjf4MRAh4sTyxvLI8'
const COLLAB_IMG_1 =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBuQcnWfgDPkkGAATkBU1buoZYipxJDuKjTGHTcm6kNs7PH7EERvX26dFcpIVHfnUwhtMh0hAVaZevRihjCL3F2j5a3ZwOS7ndGZbbX86EDXa-73w-VwMkiREYkzQLUkG1bEcr8sHXTcBlAxAkOFiddNcVnH2NgnKD_zvwzb1sLO437BwNaJBZDT8knBtAKa0arbhCAwR_aGHvlb5gAYicCsPSMHrBIJuKJ6HMfdiPCdFGdSBma2oEbKHupBtrVopPsHfqosflYcwg'
const COLLAB_IMG_2 =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCrZAME6SgI4_30qxYixQMQh7zkGMvIEUVrOQS3geBYCemR7vXWgDJxfSgSDcq0436iAxyZ6POalxAVsETNsdLEkuoZjvKdhp4PlV1rtsPh46Xukkikv3tmXRwCuJiyDPfShWLNdNHVko78eO_3fMFklDd_NbuIec5effwLKyqC5ChrzRXAmB5lcerVpjgYMgAxV92Kq0jxOoEsdN_hqrc4G_v_11pwBqmt-hr-xJGjF-rvMfCv8O0lhH6BE_fFd2TqdEbzuoIIDqc'
const TESTIMONIAL_IMG =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuB7Y4CsA5mHDsfkjxOuRaVmI3YkzGlEOLsxaRbndxZHMsJthNV5ltJXfnBY2xtCupFA4-TEBlcxABQSj5QbeqmRkx1JIGKPUKcRWCqbHMvif2gqTIJoGHYBkzy2c1RqxWaXJhTFfXHritlRO3p1RDMquW2luCp7Gnq252cUZvbFQKZd3f1ea6hL47ORTA213UpurMjZcqDUN-S5v2rb1-rGKhRag1o11DSwOR9G5ReVfzDg-mQhz0T388QAoHU8ErYIURgnwzDR-hc'

const steps = [
  { n: 1, bg: 'bg-primary-container', fg: 'text-primary', title: 'Create', desc: 'Pick a stunning template and set the occasion.' },
  { n: 2, bg: 'bg-tertiary-container', fg: 'text-tertiary', title: 'Invite', desc: 'Share the secret link with the whole group.' },
  { n: 3, bg: 'bg-secondary-container', fg: 'text-secondary', title: 'Schedule', desc: 'Set the delivery date and watch the joy unfold.' },
]

export default function LandingPage() {
  const { user, login, logout } = useAuthStore()
  const navigate = useNavigate()
  const [showLogin, setShowLogin] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoginError('')
    try {
      await login(email, password)
      navigate('/create')
    } catch {
      setLoginError('Invalid email or password.')
    }
  }

  const handleCreate = () => {
    if (user) navigate('/create')
    else setShowLogin(true)
  }

  return (
    <div className="bg-surface text-on-surface selection:bg-primary-container selection:text-on-primary-container">

      {/* NavBar */}
      <nav className="fixed top-0 w-full z-50 bg-[#fbf9f5]/80 backdrop-blur-md shadow-[0_20px_40px_rgba(113,88,91,0.06)]">
        <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
          <Link to="/" className="text-2xl font-headline font-bold text-primary no-underline">
            HeartSend
          </Link>
          <div className="hidden md:flex items-center space-x-8 font-headline text-lg tracking-tight">
            {user && (
              <Link to="/" className="text-primary/60 hover:text-primary transition-all duration-300 no-underline">
                My Cards
              </Link>
            )}
            <button
              onClick={handleCreate}
              className="text-primary border-b-2 border-primary pb-1 transition-all duration-300 bg-transparent border-x-0 border-t-0 cursor-pointer font-headline text-lg tracking-tight"
            >
              Create New
            </button>
          </div>
          <div className="flex items-center space-x-6 text-primary">
            <button className="material-symbols-outlined text-2xl hover:opacity-70 transition-opacity bg-transparent border-none cursor-pointer">
              notifications
            </button>
            {user ? (
              <button
                onClick={logout}
                title="Sign out"
                className="material-symbols-outlined text-2xl hover:opacity-70 transition-opacity bg-transparent border-none cursor-pointer"
              >
                account_circle
              </button>
            ) : (
              <button
                onClick={() => setShowLogin(true)}
                className="material-symbols-outlined text-2xl hover:opacity-70 transition-opacity bg-transparent border-none cursor-pointer"
              >
                account_circle
              </button>
            )}
          </div>
        </div>
      </nav>

      <main className="pt-24">

        {/* Hero */}
        <section className="max-w-7xl mx-auto px-8 py-20 lg:py-32 grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h1 className="text-5xl lg:text-7xl font-bold text-primary leading-tight font-headline">
              One card. Many hearts. Delivered at the{' '}
              <span className="italic">perfect</span> moment.
            </h1>
            <p className="text-xl text-on-surface-variant max-w-lg leading-relaxed">
              Collaborative group cards for life's big moments. Gather wishes from everyone, add a gift, and send it with love.
            </p>
            <div className="flex items-center gap-6 flex-wrap">
              <button
                onClick={handleCreate}
                className="bg-gradient-to-br from-primary to-primary-container text-on-primary px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
              >
                Create a Card
              </button>
              <a
                href="#how-it-works"
                className="text-primary font-medium flex items-center gap-2 hover:translate-x-1 transition-transform no-underline"
              >
                See how it works
                <span className="material-symbols-outlined">arrow_forward</span>
              </a>
            </div>
          </div>

          {/* Card preview */}
          <div className="relative group">
            <div className="absolute -inset-4 bg-primary-container/20 rounded-[3rem] blur-3xl group-hover:bg-primary-container/30 transition-all" />
            <div className="relative bg-surface-container-lowest p-6 rounded-[2rem] shadow-[0_20px_40px_rgba(113,88,91,0.06)] rotate-3 hover:rotate-0 transition-transform duration-500">
              <img
                alt="Digital Card Preview"
                className="w-full h-[450px] object-cover rounded-[1rem] mb-4"
                src={HERO_IMG}
              />
              <div className="flex justify-between items-center">
                <div className="flex -space-x-3">
                  <div className="w-10 h-10 rounded-full border-2 border-surface bg-tertiary-container flex items-center justify-center text-xs font-bold text-on-tertiary-container">JS</div>
                  <div className="w-10 h-10 rounded-full border-2 border-surface bg-primary-fixed flex items-center justify-center text-xs font-bold text-on-primary-fixed">MK</div>
                  <div className="w-10 h-10 rounded-full border-2 border-surface bg-secondary-fixed flex items-center justify-center text-xs font-bold text-on-secondary-fixed">RA</div>
                  <div className="w-10 h-10 rounded-full border-2 border-surface bg-surface-container-high flex items-center justify-center text-xs font-bold text-on-surface">+12</div>
                </div>
                <span className="text-xs uppercase tracking-widest text-outline">Collaborating now</span>
              </div>
            </div>
          </div>
        </section>

        {/* Features Bento */}
        <section className="bg-surface-container-low py-24">
          <div className="max-w-7xl mx-auto px-8">
            <div className="text-center mb-16 space-y-4">
              <span className="text-primary font-bold tracking-widest uppercase text-xs">Features</span>
              <h2 className="text-4xl font-headline text-on-background">Designed for deeper connections</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">

              {/* Collaboration — 2-col */}
              <div className="bg-surface p-10 rounded-[2rem] space-y-6 md:col-span-2">
                <div className="w-14 h-14 bg-tertiary-container rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined text-on-tertiary-container text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>groups</span>
                </div>
                <div className="space-y-3">
                  <h3 className="text-2xl font-headline">Collaborative contribution</h3>
                  <p className="text-on-surface-variant leading-relaxed">
                    Invite friends, family, or colleagues with a simple link. Everyone can add their own messages, photos, and even short videos to create a truly shared memory.
                  </p>
                </div>
                <div className="pt-4 flex gap-4 overflow-hidden">
                  <img className="w-1/2 h-40 object-cover rounded-[1rem]" alt="Diverse hands holding stationery" src={COLLAB_IMG_1} />
                  <img className="w-1/2 h-40 object-cover rounded-[1rem]" alt="Group of friends laughing" src={COLLAB_IMG_2} />
                </div>
              </div>

              {/* Scheduled Delivery — 1-col */}
              <div className="bg-surface p-10 rounded-[2rem] space-y-6">
                <div className="w-14 h-14 bg-primary-container rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined text-on-primary-container text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>schedule</span>
                </div>
                <div className="space-y-3">
                  <h3 className="text-2xl font-headline">Scheduled Delivery</h3>
                  <p className="text-on-surface-variant leading-relaxed">
                    Never miss a milestone. Set the date and time, and we'll handle the rest.
                  </p>
                </div>
              </div>

              {/* Gift Card — 1-col */}
              <div className="bg-surface p-10 rounded-[2rem] space-y-6">
                <div className="w-14 h-14 bg-secondary-container rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined text-on-secondary-container text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>card_giftcard</span>
                </div>
                <div className="space-y-3">
                  <h3 className="text-2xl font-headline">Gift Card add-ons</h3>
                  <p className="text-on-surface-variant leading-relaxed">
                    Elevate your card with a digital gift card from their favorite brands.
                  </p>
                </div>
              </div>

              {/* Templates — 2-col */}
              <div className="bg-surface p-10 rounded-[2rem] space-y-6 md:col-span-2">
                <div className="flex justify-between items-start">
                  <div className="space-y-6">
                    <div className="w-14 h-14 bg-surface-container-highest rounded-full flex items-center justify-center">
                      <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>palette</span>
                    </div>
                    <div className="space-y-3">
                      <h3 className="text-2xl font-headline">Beautiful templates</h3>
                      <p className="text-on-surface-variant leading-relaxed">
                        Artist-designed templates for every occasion, from minimalist chic to vibrant celebrations.
                      </p>
                    </div>
                  </div>
                  <div className="hidden sm:grid grid-cols-2 gap-2 rotate-2 shrink-0">
                    <div className="w-24 h-32 bg-primary-fixed-dim rounded-[1rem] shadow-sm" />
                    <div className="w-24 h-32 bg-secondary-fixed-dim rounded-[1rem] shadow-sm translate-y-4" />
                    <div className="w-24 h-32 bg-tertiary-fixed-dim rounded-[1rem] shadow-sm" />
                    <div className="w-24 h-32 bg-outline-variant rounded-[1rem] shadow-sm translate-y-4" />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-24 max-w-7xl mx-auto px-8">
          <h2 className="text-4xl font-headline text-center mb-20 text-on-background">Three steps to a smile</h2>
          <div className="relative flex flex-col md:flex-row gap-12 justify-between items-center">
            {steps.map((step, i) => (
              <>
                <div key={step.n} className="flex-1 text-center space-y-6 group">
                  <div className="relative w-24 h-24 mx-auto">
                    <div className={`absolute inset-0 ${step.bg} rounded-full group-hover:scale-110 transition-transform duration-500`} />
                    <div className={`relative w-24 h-24 flex items-center justify-center ${step.fg} font-bold text-3xl`}>{step.n}</div>
                  </div>
                  <h3 className="text-xl font-bold">{step.title}</h3>
                  <p className="text-on-surface-variant">{step.desc}</p>
                </div>
                {i < 2 && <div key={`sep-${i}`} className="hidden md:block w-px h-12 bg-outline-variant/30" />}
              </>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="bg-[#f5f3ef] py-24">
          <div className="max-w-7xl mx-auto px-8">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-headline text-primary mb-8 leading-tight">
                  "The most thoughtful gift I've ever received was a simple digital link."
                </h2>
                <div className="space-y-4">
                  <p className="text-lg text-on-surface-variant">
                    HeartSend makes it so easy to gather messages from people across different time zones. We used it for my mother's 60th birthday and she was moved to tears.
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full overflow-hidden shrink-0">
                      <img className="w-full h-full object-cover" alt="Elena Rodriguez" src={TESTIMONIAL_IMG} />
                    </div>
                    <div>
                      <p className="font-bold text-on-surface">Elena Rodriguez</p>
                      <p className="text-sm text-outline">Grateful Daughter</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 mt-8">
                  <div className="bg-surface-container-lowest p-6 rounded-[1rem] shadow-sm">
                    <div className="flex text-secondary-container mb-2">
                      {[0, 1, 2, 3, 4].map(i => (
                        <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      ))}
                    </div>
                    <p className="text-sm italic">"Changed the way our office does birthdays!"</p>
                  </div>
                  <div className="bg-surface-container-lowest p-6 rounded-[1rem] shadow-sm">
                    <p className="text-sm italic">"The gift card integration is so seamless. 10/10."</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-surface-container-lowest p-6 rounded-[1rem] shadow-sm">
                    <p className="text-sm italic">"Beautiful templates that actually look premium."</p>
                  </div>
                  <div className="bg-surface-container-lowest p-6 rounded-[1rem] shadow-sm">
                    <p className="text-sm italic">"Love the scheduled delivery feature."</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-32 text-center max-w-4xl mx-auto px-8">
          <div className="bg-gradient-to-br from-primary to-primary-container p-16 rounded-[2rem] text-on-primary space-y-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
            <h2 className="text-4xl font-headline relative z-10">Ready to send some warmth?</h2>
            <p className="text-xl opacity-90 relative z-10">Start your first group card in seconds. No credit card required to start.</p>
            <button
              onClick={handleCreate}
              className="bg-surface text-primary px-10 py-4 rounded-full font-bold text-lg hover:bg-surface-container-low transition-colors relative z-10"
            >
              Get Started Now
            </button>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-[#f5f3ef] w-full py-12 px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 max-w-7xl mx-auto">
          <div className="font-headline text-xl font-semibold text-primary">HeartSend</div>
          <div className="flex flex-wrap justify-center gap-8 text-sm tracking-wide uppercase">
            <a href="#how-it-works" className="text-primary/70 hover:opacity-80 transition-opacity no-underline">How it Works</a>
            <a href="#" className="text-primary/70 hover:opacity-80 transition-opacity no-underline">Features</a>
            <a href="#" className="text-primary/70 hover:opacity-80 transition-opacity no-underline">Privacy Policy</a>
            <a href="#" className="text-primary/70 hover:opacity-80 transition-opacity no-underline">Support</a>
          </div>
          <div className="text-primary text-sm tracking-wide uppercase">
            © 2024 HeartSend. Created with intentional warmth.
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center pb-6 pt-2 px-4 bg-[#fbf9f5]/90 backdrop-blur-xl rounded-t-[2rem] z-50 shadow-[0_-10px_30px_rgba(113,88,91,0.08)]">
        <div className="flex flex-col items-center text-primary/50 p-3">
          <span className="material-symbols-outlined">home</span>
          <span className="text-[10px] font-medium tracking-wider uppercase mt-1">Home</span>
        </div>
        <button
          onClick={handleCreate}
          className="flex flex-col items-center bg-primary-container text-primary rounded-full p-3 active:scale-90 transition-transform border-none cursor-pointer"
        >
          <span className="material-symbols-outlined">add_circle</span>
          <span className="text-[10px] font-medium tracking-wider uppercase mt-1">Create</span>
        </button>
        <div className="flex flex-col items-center text-primary/50 p-3">
          <span className="material-symbols-outlined">drafts</span>
          <span className="text-[10px] font-medium tracking-wider uppercase mt-1">Drafts</span>
        </div>
        <div className="flex flex-col items-center text-primary/50 p-3">
          <span className="material-symbols-outlined">person</span>
          <span className="text-[10px] font-medium tracking-wider uppercase mt-1">Account</span>
        </div>
      </nav>

      {/* Login Modal */}
      {showLogin && (
        <div
          className="fixed inset-0 z-[500] flex items-center justify-center"
          style={{ background: 'rgba(113,88,91,0.15)', backdropFilter: 'blur(4px)' }}
          onClick={e => e.target === e.currentTarget && setShowLogin(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            className="relative bg-surface rounded-[1rem] p-10 w-[360px] shadow-[0_20px_40px_rgba(113,88,91,0.12)]"
          >
            <h2 className="text-2xl font-headline mb-6 text-primary">Sign in to HeartSend</h2>
            {loginError && <p className="text-error mb-4 text-sm">{loginError}</p>}
            <form onSubmit={handleLogin} className="flex flex-col gap-4">
              <input
                placeholder="Email"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="bg-surface-container-low rounded-[1rem] px-4 py-3 text-sm text-primary outline-none border-none"
                style={{ fontFamily: 'inherit' }}
              />
              <input
                placeholder="Password"
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="bg-surface-container-low rounded-[1rem] px-4 py-3 text-sm text-primary outline-none border-none"
                style={{ fontFamily: 'inherit' }}
              />
              <GradientButton type="submit" fullWidth>Sign In</GradientButton>
            </form>
            <p className="text-center mt-4 text-sm text-tertiary">
              No account?{' '}
              <Link to="/create" onClick={() => setShowLogin(false)} className="underline text-tertiary">
                Register here
              </Link>
            </p>
            <button
              onClick={() => setShowLogin(false)}
              className="absolute right-4 top-4 text-primary text-xl bg-transparent border-none cursor-pointer leading-none"
            >
              ×
            </button>
          </motion.div>
        </div>
      )}

    </div>
  )
}
