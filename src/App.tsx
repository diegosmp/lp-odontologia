import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react'
import { categories, clinic, questions, treatments } from './content'
import type { MouseEvent, ReactNode, RefObject } from 'react'

type Treatment = typeof treatments[number]

function Tooth() {
  return <svg className="tooth" viewBox="0 0 440 480" role="img" aria-label="Molar de cerâmica em uma composição editorial">
    <defs>
      <linearGradient id="porcelain" x1="90" x2="345" y1="65" y2="425" gradientUnits="userSpaceOnUse"><stop stopColor="#fffdf4"/><stop offset=".48" stopColor="#e6e2d5"/><stop offset=".75" stopColor="#c5c8b9"/><stop offset="1" stopColor="#f4eee1"/></linearGradient>
      <linearGradient id="shade" x1="105" x2="342" y1="90" y2="375" gradientUnits="userSpaceOnUse"><stop stopColor="white" stopOpacity=".8"/><stop offset="1" stopColor="#6b8173" stopOpacity=".14"/></linearGradient>
      <filter id="softShadow" x="45" y="35" width="370" height="420" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="20"/></filter>
    </defs>
    <ellipse cx="231" cy="391" rx="126" ry="22" fill="#071b19" opacity=".28" filter="url(#softShadow)"/>
    <path d="M91 151C91 98 127 67 171 68c28 1 40 15 59 15s31-14 59-15c44-1 80 30 80 83 0 41-14 69-32 101-16 29-26 105-51 106-24 1-24-92-56-93-31-1-33 94-57 93-25-1-35-77-51-106-18-32-31-60-31-101Z" fill="url(#porcelain)" stroke="#fffdf3" strokeWidth="3"/>
    <path d="M113 148c0-37 23-62 53-64 23-1 38 15 64 16 26-1 41-17 64-16 30 2 53 27 53 64 0 32-12 55-27 82-18 32-25 87-39 102-8 9-12-55-43-59-3 0-6 0-9 1" fill="url(#shade)" opacity=".8"/>
    <path d="M135 117c13-22 33-28 52-27" fill="none" stroke="white" strokeLinecap="round" strokeWidth="8" opacity=".72"/>
    <path d="M320 193c-9 27-22 45-31 62" fill="none" stroke="#9ba99c" strokeLinecap="round" strokeWidth="5" opacity=".35"/>
  </svg>
}

function RoomIllustration() {
  return <svg className="room-art" viewBox="0 0 760 590" role="img" aria-label="Ilustração original de um consultório com luz natural e materiais acolhedores">
    <rect width="760" height="590" fill="#d8d5c7"/><path d="M0 0h760v372H0z" fill="#e7e3d6"/><path d="M440 0h260v308H440z" fill="#b7c4b5"/><path d="M460 0h220v285H460z" fill="#c7d0c2"/><path d="M570 0v285M460 148h220" stroke="#e6e3d6" strokeWidth="8"/>
    <path d="M0 386h760v204H0z" fill="#b8a98d"/><path d="M0 420h760" stroke="#a59679" strokeWidth="4"/><path d="M108 315h230v18H108z" fill="#806c55"/><path d="M129 333h14v129h-14zm178 0h14v129h-14z" fill="#725f4c"/><path d="M84 461h267v20H84z" fill="#594e40"/>
    <path d="M385 373c0-42 34-74 78-74s78 32 78 74v71H385z" fill="#66766a"/><path d="M402 391c0-29 25-51 61-51s61 22 61 51v53H402z" fill="#829083"/><path d="M380 445h170v21H380z" fill="#504c3d"/><path d="M400 466h14v100h-14zm117 0h14v100h-14z" fill="#5b5143"/>
    <path d="M620 390c0-29 23-53 52-53v103h-52z" fill="#78836d"/><path d="M674 338c-12-44 4-70 26-87 2 34 4 64-26 87zm-11 3c-36-26-40-53-34-80 24 19 46 40 34 80zm9-2c14-37 41-49 66-47-14 28-30 52-66 47z" fill="#77896f"/><path d="M627 444h66l-9 47h-48z" fill="#9c775d"/>
    <path d="M33 0h18v590H33z" fill="#d8d5c7" opacity=".7"/><path d="M0 0h760v590H0z" fill="url(#roomGlow)" opacity=".22"/><defs><linearGradient id="roomGlow" x1="90" x2="440" y1="0" y2="420" gradientUnits="userSpaceOnUse"><stop stopColor="#fff"/><stop offset="1" stopColor="#d6b88a" stopOpacity="0"/></linearGradient></defs>
  </svg>
}

function Dialog({ title, onClose, children, returnFocus }: { title: string; onClose: () => void; children: ReactNode; returnFocus?: RefObject<HTMLElement | null> }) {
  const dialog = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    const root = document.getElementById('root')
    const oldOverflow = document.body.style.overflow
    const oldInert = root?.inert ?? false
    const oldAriaHidden = root?.getAttribute('aria-hidden')
    document.body.style.overflow = 'hidden'
    if (root) {
      root.inert = true
      root.setAttribute('aria-hidden', 'true')
    }
    const focusable = () => [...(dialog.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])') ?? [])]
      .filter(item => item.getClientRects().length > 0 && !item.closest('[inert]'))
    focusable()[0]?.focus()
    const keydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'Tab') {
        const items = focusable()
        if (!items.length) return
        const active = document.activeElement
        if (event.shiftKey && (active === items[0] || !dialog.current?.contains(active))) { event.preventDefault(); items.at(-1)?.focus() }
        else if (!event.shiftKey && (active === items.at(-1) || !dialog.current?.contains(active))) { event.preventDefault(); items[0].focus() }
      }
    }
    document.addEventListener('keydown', keydown)
    return () => {
      document.body.style.overflow = oldOverflow
      if (root) {
        root.inert = oldInert
        if (oldAriaHidden == null) root.removeAttribute('aria-hidden')
        else root.setAttribute('aria-hidden', oldAriaHidden)
      }
      document.removeEventListener('keydown', keydown)
      const fallback = returnFocus?.current
      if (previous?.isConnected && previous.getClientRects().length > 0 && !previous.closest('[inert]')) previous.focus()
      else fallback?.focus()
    }
  }, [onClose])
  return createPortal(<div className="scrim" onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}>
    <section className="dialog" role="dialog" aria-modal="true" aria-label={title} tabIndex={-1} ref={dialog}>
      <button className="dialog-close icon-button" onClick={onClose} aria-label="Fechar painel"><X size={20}/></button>{children}
    </section>
  </div>, document.body)
}

export default function App() {
  const [category, setCategory] = useState<(typeof categories)[number]>('Todos')
  const [activeTreatment, setActiveTreatment] = useState<Treatment | null>(null)
  const [demoOpen, setDemoOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeStep, setActiveStep] = useState(0)
  const stepRefs = useRef<(HTMLLIElement | null)[]>([])
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const treatmentTriggerRef = useRef<HTMLElement | null>(null)
  const dialogReturnFocusRef = useRef<HTMLElement | null>(null)
  const shownTreatments = treatments.filter(item => category === 'Todos' || item.category === category)
  const closeTreatment = useRef(() => setActiveTreatment(null)).current
  const closeDemo = useRef(() => setDemoOpen(false)).current

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      const current = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (current) setActiveStep(Number((current.target as HTMLElement).dataset.step))
    }, { rootMargin: '-25% 0px -45% 0px', threshold: [0, .3, .6, 1] })
    stepRefs.current.forEach(step => step && observer.observe(step))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const openSchedule = (event: MouseEvent<HTMLElement>) => {
    if (clinic.whatsappUrl) {
      setMenuOpen(false)
      window.location.assign(clinic.whatsappUrl)
      return
    }
    dialogReturnFocusRef.current = menuOpen ? menuButtonRef.current : activeTreatment ? treatmentTriggerRef.current : event.currentTarget
    setMenuOpen(false)
    setActiveTreatment(null)
    setDemoOpen(true)
  }
  return <>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <header className="site-header">
      <a className="wordmark" href="#inicio" aria-label="Âmbar Odontologia, início"><span className="brand-symbol" aria-hidden="true">Â</span><span>âmbar<span className="brand-small">odontologia</span></span></a>
      <button ref={menuButtonRef} className="mobile-menu icon-button" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Navegação principal">
        <a href="#jeito" onClick={() => setMenuOpen(false)}>Nosso jeito</a><a href="#tratamentos" onClick={() => setMenuOpen(false)}>Tratamentos</a><a href="#consulta" onClick={() => setMenuOpen(false)}>Primeira consulta</a>
        <button className="nav-action" onClick={openSchedule}>Agendar avaliação <ArrowUpRight size={16}/></button>
      </nav>
    </header>
    <main id="conteudo">
      <section className="hero" id="inicio" aria-labelledby="hero-title">
        <div className="hero-copy"><span className="eyebrow"><i/> ODONTOLOGIA COM ESCUTA</span><h1 id="hero-title">Cuidado com<br/>o seu sorriso.<br/><em>No seu tempo.</em></h1><p>Uma primeira avaliação com escuta e orientações claras para você decidir com tranquilidade.</p><div className="hero-actions"><button className="button button-copper" onClick={openSchedule}>Agendar avaliação <ArrowUpRight size={17}/></button><a className="text-link light-link" href="#tratamentos">Conhecer os tratamentos <ArrowDownRight size={17}/></a></div></div>
        <div className="hero-art"><span className="hero-art-index">PEÇA DE ESTUDO&nbsp; / &nbsp;01</span><div className="tooth-stage"><div className="tooth-halo"/><Tooth/><span className="tooth-cross cross-one"/><span className="tooth-cross cross-two"/></div><div className="editorial-card"><span>01 / PRIMEIRA AVALIAÇÃO</span><i/><strong>Um começo<br/>sem pressa.</strong><small>ESCUTA · CUIDADO · CLAREZA</small></div><span className="hero-side-note">ÂMBAR ODONTOLOGIA&nbsp; — &nbsp;CUIDADO EM CADA ETAPA</span></div>
        <div className="hero-foot"><a href="#jeito"><span className="scroll-mark"><ArrowDownRight size={16}/></span>UM JEITO MAIS PRÓXIMO DE CUIDAR</a><span>PROJETO CONCEITUAL&nbsp; / &nbsp;01—05</span></div>
      </section>

      <section className="story section-wrap" id="jeito">
        <div className="story-visual"><RoomIllustration/><span className="visual-corner">Â / ESPAÇO DE CUIDADO</span></div>
        <div className="story-copy"><span className="eyebrow dark-eyebrow">01 — NOSSO JEITO DE CUIDAR</span><h2>Um espaço para<br/>se sentir <em>à vontade.</em></h2><p>Uma consulta começa com conversa. Queremos entender o que você sente, o que espera e quais dúvidas trouxe.</p><p>O ambiente também faz parte desse cuidado: luz suave, materiais naturais e tempo para explicar cada etapa.</p><a className="text-link" href="#consulta">Ver como é a primeira consulta <ArrowUpRight size={17}/></a><span className="story-signature">Cuidado que começa pela escuta.</span></div>
      </section>

      <section className="treatments section-wrap" id="tratamentos">
        <div className="section-heading"><div><span className="eyebrow dark-eyebrow">02 — CUIDADOS EM ODONTOLOGIA</span><h2>Tratamentos para<br/><em>cada momento.</em></h2></div><p>Conheça algumas possibilidades.<br/>A indicação é sempre conversada em avaliação.</p></div>
        <div className="filter-row" role="group" aria-label="Filtrar tratamentos por categoria">{categories.map(name => <button key={name} className={category === name ? 'filter active' : 'filter'} aria-pressed={category === name} onClick={() => setCategory(name)}>{name}{category === name && <span aria-hidden="true">↗</span>}</button>)}</div>
        <div className="treatment-grid" aria-live="polite">{shownTreatments.map((treatment, index) => <article className="treatment-card" key={treatment.id}><span className="card-number">0{index + 1}<i> / {treatment.category}</i></span><div className="card-mark" aria-hidden="true">{index % 2 === 0 ? '◌' : '⌁'}</div><h3>{treatment.name}</h3><p>{treatment.summary}</p><button className="card-link" aria-label={`Saiba mais sobre ${treatment.name}`} onClick={event => { treatmentTriggerRef.current = event.currentTarget; setActiveTreatment(treatment) }}>Saiba mais <ArrowUpRight size={16}/></button></article>)}</div>
        <div className="treatment-foot"><span>AS OPÇÕES DEPENDEM DE AVALIAÇÃO INDIVIDUAL.</span><span>TOTAL DO CATÁLOGO&nbsp; / &nbsp;06 CUIDADOS&nbsp; / &nbsp;03 ÁREAS</span></div>
      </section>

      <section className="consultation" id="consulta">
        <div className="consultation-inner"><div className="section-heading consultation-heading"><div><span className="eyebrow dark-eyebrow">03 — SUA PRIMEIRA CONSULTA</span><h2>Um passo de<br/><em>cada vez.</em></h2></div><p>Você acompanha cada etapa.<br/>A conversa orienta o caminho.</p></div>
          <div className="steps-layout"><div className="progress-dial" aria-label={`Etapa ${activeStep + 1} de 3`}><div className="dial-ring"><svg viewBox="0 0 220 220" aria-hidden="true"><circle className="dial-track" cx="110" cy="110" r="99"/><circle className="dial-progress" cx="110" cy="110" r="99" style={{ strokeDashoffset: `${622 - (activeStep + 1) * 207}` }}/></svg><span>0{activeStep + 1}<small> / 03</small></span></div><span className="dial-caption">SEU TEMPO, SEU CUIDADO</span></div>
            <ol className="step-list">{[
              ['Conversa', 'A gente começa pelo que você tem a dizer: seu histórico, suas dúvidas e o que espera da consulta.'],
              ['Avaliação', 'A saúde dos dentes e gengivas é observada com atenção, respeitando seu conforto e seu ritmo.'],
              ['Próximos passos', 'Você recebe explicações e pode conversar sobre as possibilidades antes de decidir como seguir.'],
            ].map(([title, text], index) => <li key={title} data-step={index} ref={node => { stepRefs.current[index] = node }} className={activeStep === index ? 'step is-active' : 'step'}><span className="step-id">0{index + 1} / {title.toLocaleUpperCase('pt-BR')}</span><div><h3>{title}</h3><p>{text}</p></div><span className="step-check" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span></li>)}</ol>
          </div>
          <div className="consultation-bottom"><span>VOCÊ PODE PERGUNTAR, PAUSAR E ENTENDER.</span><a className="text-link" href="#faq">Dúvidas frequentes <ArrowUpRight size={16}/></a></div>
        </div>
      </section>

      <section className="faq section-wrap" id="faq"><div className="faq-intro"><span className="eyebrow dark-eyebrow">04 — ANTES DE COMEÇAR</span><h2>Dúvidas<br/><em>frequentes.</em></h2><p>Separamos respostas sobre a primeira avaliação e sobre esta demonstração.</p></div><div className="faq-list">{questions.map((item, index) => <details key={item.question} className="faq-item"><summary><span><i>0{index + 1}</i>{item.question}</span><b aria-hidden="true">+</b></summary><p>{item.answer}</p></details>)}</div></section>

      <section className="closing">
        <div className="closing-inner"><div className="closing-copy"><span className="eyebrow">05 — SEU PRIMEIRO ENCONTRO</span><h2>Sua primeira<br/><em>avaliação.</em></h2><p>Conversa, avaliação e próximos passos. Tudo começa por entender o que você precisa.</p><button className="button button-copper" onClick={openSchedule}>Agendar avaliação <ArrowUpRight size={17}/></button></div><div className="closing-card"><span className="closing-brand">Â<span>ÂMBAR ODONTOLOGIA</span></span><div className="receipt-rule"/><p><b>01</b> &nbsp; Conversa</p><p><b>02</b> &nbsp; Avaliação</p><p><b>03</b> &nbsp; Próximos passos</p><div className="receipt-rule"/><span className="card-note">UM PASSO DE CADA VEZ.</span><span className="card-stamp">A / 01</span></div></div>
        <footer className="footer"><a className="wordmark footer-wordmark" href="#inicio"><span className="brand-symbol" aria-hidden="true">Â</span><span>âmbar<span className="brand-small">odontologia</span></span></a><span>PROJETO CONCEITUAL DE PORTFÓLIO</span><a href="#inicio">Voltar ao início <ArrowUpRight size={15}/></a><small>© {new Date().getFullYear()} Âmbar Odontologia&nbsp; · &nbsp;Projeto conceitual. Sem atendimento real.</small></footer>
      </section>
    </main>
    {activeTreatment && <Dialog title={activeTreatment.name} onClose={closeTreatment} returnFocus={treatmentTriggerRef}><div className="dialog-content"><span className="eyebrow dark-eyebrow">{activeTreatment.category.toLocaleUpperCase('pt-BR')}</span><h2>{activeTreatment.name}</h2><p>{activeTreatment.detail}</p><p className="dialog-note">A indicação de tratamento depende de avaliação profissional individual.</p><button className="button button-dark" onClick={openSchedule}>Agendar avaliação <ArrowUpRight size={16}/></button></div></Dialog>}
    {demoOpen && <Dialog title="Demonstração de agendamento" onClose={closeDemo} returnFocus={dialogReturnFocusRef}><div className="dialog-content demo-content"><span className="demo-icon">Â</span><span className="eyebrow dark-eyebrow">DEMONSTRAÇÃO DE PORTFÓLIO</span><h2>Este é um fluxo<br/>de demonstração.</h2><p>Em um site real, você seguiria para o canal de agendamento da clínica. Esta demonstração não coleta dados e não envia mensagens.</p><button className="text-link dialog-back" onClick={closeDemo}>Voltar à página <ArrowRight size={16}/></button></div></Dialog>}
    <a className="mobile-cta" href="#inicio" onClick={event => { event.preventDefault(); openSchedule(event) }}>Agendar avaliação <ArrowUpRight size={16}/></a>
  </>
}
