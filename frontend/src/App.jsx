import { useEffect, useMemo, useState } from 'react'
import * as Motion from 'framer-motion'
import {
  BadgeDollarSign,
  Bot,
  CheckCircle2,
  ChevronRight,
  Menu,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
  Upload,
  WalletCards,
  X,
} from 'lucide-react'
import SectionHeading from './components/SectionHeading'
import {
  chatResponses,
  initialForm,
  quickQuestions,
  reasons,
  testimonials,
  trustLogos,
  valuationBadges,
  workflowSteps,
} from './data/siteContent'
import './App.css'

const iconMap = {
  Upload,
  BadgeDollarSign,
  WalletCards,
}

const initialChatMessages = [
  {
    sender: 'assistant',
    text: 'SoftSell AI is here to answer resale, security, and valuation questions.',
  },
]

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateForm(values) {
  const errors = {}

  if (!values.name.trim()) errors.name = 'Name is required.'
  if (!values.email.trim()) {
    errors.email = 'Email is required.'
  } else if (!emailPattern.test(values.email)) {
    errors.email = 'Enter a valid email address.'
  }
  if (!values.company.trim()) errors.company = 'Company is required.'
  if (!values.licenseType.trim()) errors.licenseType = 'Select a license type.'
  if (!values.message.trim()) {
    errors.message = 'Tell us what you want to sell.'
  } else if (values.message.trim().length < 20) {
    errors.message = 'Message should be at least 20 characters.'
  }

  return errors
}

function App() {
  const [theme, setTheme] = useState('light')
  const [menuOpen, setMenuOpen] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [chatOpen, setChatOpen] = useState(true)
  const [isTyping, setIsTyping] = useState(false)
  const [chatMessages, setChatMessages] = useState(initialChatMessages)
  const [formValues, setFormValues] = useState(initialForm)
  const [formErrors, setFormErrors] = useState({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  const themeLabel = theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'
  const valuationBadge = useMemo(
    () => valuationBadges[formValues.licenseType] ?? 'Market Review',
    [formValues.licenseType],
  )

  useEffect(() => {
    const toastTimer = window.setTimeout(() => {
      setShowToast(true)
    }, 2000)

    return () => window.clearTimeout(toastTimer)
  }, [])

  useEffect(() => {
    if (!showToast) return undefined

    const hideTimer = window.setTimeout(() => {
      setShowToast(false)
    }, 4200)

    return () => window.clearTimeout(hideTimer)
  }, [showToast])

  function handleThemeToggle() {
    setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'))
  }

  function handleMenuToggle() {
    setMenuOpen((current) => !current)
  }

  function handleChange(event) {
    const { name, value } = event.target

    setFormValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }))

    setFormErrors((currentErrors) => ({
      ...currentErrors,
      [name]: '',
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const errors = validateForm(formValues)
    setFormErrors(errors)
    setIsSubmitted(false)

    if (Object.keys(errors).length > 0) return

    setIsSubmitted(true)
    setFormValues(initialForm)
  }

  function handlePromptClick(question) {
    const response =
      chatResponses[question] ||
      'SoftSell can help with transfer rules, valuation timing, and payout expectations.'

    setChatOpen(true)
    setIsTyping(true)
    setChatMessages((currentMessages) => [
      ...currentMessages,
      { sender: 'user', text: question },
    ])

    window.setTimeout(() => {
      setChatMessages((currentMessages) => [
        ...currentMessages,
        { sender: 'assistant', text: response },
      ])
      setIsTyping(false)
    }, 1000)
  }

  return (
    <div className={`page-shell theme-${theme}`}>
      <header className="site-header">
        <a className="brand" href="#hero" aria-label="SoftSell home">
          <span className="brand-mark">S</span>
          <span className="brand-copy">
            <strong>SoftSell</strong>
            <span>Software resale marketplace</span>
          </span>
        </a>

        <button
          type="button"
          className="menu-toggle"
          onClick={handleMenuToggle}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav className={`site-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Primary">
          <a href="#workflow" onClick={() => setMenuOpen(false)}>
            Workflow
          </a>
          <a href="#why-softsell" onClick={() => setMenuOpen(false)}>
            Why us
          </a>
          <a href="#testimonials" onClick={() => setMenuOpen(false)}>
            Reviews
          </a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>
          <button
            type="button"
            className="theme-toggle"
            onClick={handleThemeToggle}
            aria-label={themeLabel}
          >
            {theme === 'light' ? 'Dark' : 'Light'}
          </button>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="hero">
          <div className="hero-copy">
            <span className="eyebrow">Recover budget from unused software</span>
            <h1>Don&apos;t let your unused software gather digital dust.</h1>
            <p className="hero-text">
              SoftSell helps finance, procurement, and IT teams resell dormant
              licenses through secure transfers, fast valuations, and verified
              buyer demand.
            </p>

            <div className="hero-actions">
              <a className="primary-button" href="#contact">
                Get a Quote
                <ChevronRight size={18} />
              </a>
              <a className="secondary-button" href="#workflow">
                Explore the Workflow
              </a>
            </div>

            <ul className="hero-highlights" aria-label="Key trust signals">
              <li>
                <ShieldCheck size={18} />
                Enterprise-safe transfer controls
              </li>
              <li>
                <Sparkles size={18} />
                Quotes in as little as 24 hours
              </li>
              <li>
                <CheckCircle2 size={18} />
                Buyer-matched payout workflow
              </li>
            </ul>
          </div>

          <Motion.motion.div
            className="hero-glass"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <div className="glass-grid"></div>
            <div className="hero-metric">
              <span>Average recovery value</span>
              <strong>72% of original license cost</strong>
            </div>
            <div className="hero-mini-panels">
              <div className="mini-panel">
                <span>High-demand category</span>
                <strong>Developer and security tooling</strong>
              </div>
              <div className="mini-panel">
                <span>Current queue</span>
                <strong>14 buyers reviewing available inventory</strong>
              </div>
            </div>
            <div className="hero-chart">
              <div className="hero-bar hero-bar-a"></div>
              <div className="hero-bar hero-bar-b"></div>
              <div className="hero-bar hero-bar-c"></div>
              <div className="hero-bar hero-bar-d"></div>
            </div>
          </Motion.motion.div>
        </section>

        <section className="trust-strip" aria-label="Trusted software ecosystems">
          <span>Trusted by teams working across</span>
          <div className="logo-track">
            <div className="logo-marquee">
              {[...trustLogos, ...trustLogos].map((logo, index) => (
                <span className="logo-pill" key={`${logo}-${index}`}>
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section" id="workflow">
          <SectionHeading
            eyebrow="How it works"
            title="A resale workflow that feels operationally simple"
            description="The desktop layout uses a connected step rail, while mobile stacks the same flow into readable cards."
          />

          <div className="workflow-rail">
            {workflowSteps.map((step, index) => {
              const Icon = iconMap[step.icon]

              return (
                <div className="workflow-item" key={step.title}>
                  <Motion.motion.div
                    className="workflow-card"
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.45, delay: index * 0.12 }}
                  >
                    <div className="workflow-icon">
                      <Icon size={22} />
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </Motion.motion.div>

                  {index < workflowSteps.length - 1 ? (
                    <Motion.motion.div
                      className="workflow-line"
                      initial={{ scaleX: 0, scaleY: 0 }}
                      whileInView={{ scaleX: 1, scaleY: 1 }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ duration: 0.55, delay: index * 0.12 }}
                    />
                  ) : null}
                </div>
              )
            })}
          </div>
        </section>

        <section className="content-section" id="why-softsell">
          <SectionHeading
            eyebrow="Why choose SoftSell"
            title="Designed to look premium and operate predictably"
            description="Each benefit tile gets a subtle motion lift on hover so the section feels interactive without becoming noisy."
          />

          <div className="reasons-grid">
            {reasons.map((reason, index) => (
              <Motion.motion.article
                className="reason-card"
                key={reason.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.05 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
              >
                <div className="reason-icon">
                  <CheckCircle2 size={20} />
                </div>
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </Motion.motion.article>
            ))}
          </div>
        </section>

        <section className="content-section" id="testimonials">
          <SectionHeading
            eyebrow="Customer testimonials"
            title="Operators use SoftSell when shelfware starts costing real money"
          />

          <div className="testimonial-grid">
            {testimonials.map((testimonial, index) => (
              <Motion.motion.article
                className="testimonial-card"
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: index * 0.1 }}
              >
                <div className="review-stars" aria-hidden="true">
                  <span>5/5 rating</span>
                  <small>Gold-standard review</small>
                </div>
                <p className="testimonial-quote">&ldquo;{testimonial.quote}&rdquo;</p>
                <div className="testimonial-meta">
                  <strong>{testimonial.name}</strong>
                  <span>
                    {testimonial.role}, {testimonial.company}
                  </span>
                </div>
              </Motion.motion.article>
            ))}
          </div>
        </section>

        <section className="content-section contact-section" id="contact">
          <SectionHeading
            eyebrow="Contact"
            title="Share your license inventory and get a practical next step"
            description="The form stays frontend-only, but the interaction model is tighter: floating labels, inline validation, and a live valuation badge."
          />

          <div className="contact-grid">
            <div className="contact-copy">
              <div className="contact-panel">
                <strong>Best fit</strong>
                <span>
                  IT, procurement, and finance teams managing surplus software
                  after vendor or headcount changes.
                </span>
              </div>
              <div className="contact-panel">
                <strong>Response window</strong>
                <span>
                  Most qualified submissions receive a valuation response within
                  one business day.
                </span>
              </div>
              <div className="contact-panel contact-panel-amber">
                <strong>Current valuation signal</strong>
                <span>{valuationBadge}</span>
              </div>
            </div>

            <form className="lead-form" onSubmit={handleSubmit} noValidate>
              <label className={`field ${formValues.name ? 'has-value' : ''}`}>
                <input
                  type="text"
                  name="name"
                  value={formValues.name}
                  onChange={handleChange}
                  placeholder=" "
                />
                <span className="field-label">Name</span>
                {formErrors.name ? <span className="field-error">{formErrors.name}</span> : null}
              </label>

              <label className={`field ${formValues.email ? 'has-value' : ''}`}>
                <input
                  type="email"
                  name="email"
                  value={formValues.email}
                  onChange={handleChange}
                  placeholder=" "
                />
                <span className="field-label">Email</span>
                {formErrors.email ? <span className="field-error">{formErrors.email}</span> : null}
              </label>

              <label className={`field ${formValues.company ? 'has-value' : ''}`}>
                <input
                  type="text"
                  name="company"
                  value={formValues.company}
                  onChange={handleChange}
                  placeholder=" "
                />
                <span className="field-label">Company</span>
                {formErrors.company ? (
                  <span className="field-error">{formErrors.company}</span>
                ) : null}
              </label>

              <label className="field field-select has-value">
                <select
                  name="licenseType"
                  value={formValues.licenseType}
                  onChange={handleChange}
                >
                  {Object.keys(valuationBadges).map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
                <span className="field-label">License type</span>
                <span className="valuation-badge">{valuationBadge}</span>
                {formErrors.licenseType ? (
                  <span className="field-error">{formErrors.licenseType}</span>
                ) : null}
              </label>

              <label className={`field field-full ${formValues.message ? 'has-value' : ''}`}>
                <textarea
                  name="message"
                  value={formValues.message}
                  onChange={handleChange}
                  rows="5"
                  placeholder=" "
                />
                <span className="field-label">Message</span>
                {formErrors.message ? (
                  <span className="field-error">{formErrors.message}</span>
                ) : null}
              </label>

              <div className="field-full form-actions">
                <button type="submit" className="primary-button">
                  Request Valuation
                  <ChevronRight size={18} />
                </button>
                {isSubmitted ? (
                  <p className="success-message">
                    Inquiry captured. This demo keeps the submission frontend-only.
                  </p>
                ) : null}
              </div>
            </form>
          </div>
        </section>
      </main>

      <Motion.AnimatePresence>
        {showToast ? (
          <Motion.motion.div
            className="payout-toast"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
          >
            <span>Recent payout</span>
            <strong>Microsoft Enterprise license sold for $1,200</strong>
          </Motion.motion.div>
        ) : null}
      </Motion.AnimatePresence>

      <div className={`chat-shell ${chatOpen ? 'is-open' : ''}`}>
        <button
          type="button"
          className="chat-bubble"
          onClick={() => setChatOpen((current) => !current)}
          aria-label={chatOpen ? 'Close AI chat widget' : 'Open AI chat widget'}
        >
          <MessageSquareText size={20} />
          <span>AI Chat</span>
        </button>

        <Motion.AnimatePresence>
          {chatOpen ? (
            <Motion.motion.aside
              className="chat-widget"
              aria-label="AI customer chat"
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.97 }}
              transition={{ duration: 0.2 }}
            >
              <div className="chat-header">
                <div>
                  <strong>SoftSell AI Guide</strong>
                  <span>Mocked LLM-style support experience</span>
                </div>
                <Bot size={18} />
              </div>

              <div className="chat-body">
                {chatMessages.map((message, index) => (
                  <div
                    key={`${message.sender}-${index}`}
                    className={`chat-message chat-message-${message.sender}`}
                  >
                    {message.text}
                  </div>
                ))}

                {isTyping ? (
                  <div className="chat-message chat-message-assistant typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                ) : null}
              </div>

              <div className="chat-prompts">
                {quickQuestions.map((question) => (
                  <button
                    key={question}
                    type="button"
                    className="chat-prompt"
                    onClick={() => handlePromptClick(question)}
                    disabled={isTyping}
                  >
                    {question}
                  </button>
                ))}
              </div>
            </Motion.motion.aside>
          ) : null}
        </Motion.AnimatePresence>
      </div>
    </div>
  )
}

export default App
