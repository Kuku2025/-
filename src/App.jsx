import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Building2,
  Cpu,
  Mail,
  Palette,
  PenTool,
  Phone,
  Sparkles,
} from 'lucide-react'
import BorderGlow from './BorderGlow'
import './App.css'

const profile = {
  name: 'ZHANG DESIGN',
  title: '视觉设计师 / AI 设计师 / 品牌设计师 / 建筑设计师',
  intro:
    '以视觉系统、品牌叙事、AI 生成流程和空间思维为核心，构建设计从概念到落地的完整表达。关注材质、秩序、比例与技术感，让品牌在屏幕、空间与内容传播中保持一致的高级感。',
  email: 'hello@portfolio.design',
  phone: '+86 138 0000 0000',
  location: 'China / Remote',
}

const stats = [
  ['8+', '跨领域项目经验'],
  ['36', '品牌与视觉提案'],
  ['12', '空间 / 展陈概念'],
  ['AI', '设计工作流整合'],
]

const projects = [
  {
    title: 'Brand Identity',
    type: '品牌视觉系统',
    year: '2026',
    scope: 'Brand Identity / Visual System',
    description: '以网格秩序和高识别度图形语言建立完整品牌视觉，适用于发布会、官网与社交传播。',
  },
  {
    title: 'AI Campaign Visuals',
    type: 'AI 视觉创意',
    year: '2025',
    scope: 'AI Art Direction / Campaign',
    description:
      '结合 AI 生成、视觉筛选与后期合成流程，快速搭建具有未来感的活动主视觉和内容模板。',
  },
  {
    title: 'Architectural Exhibition',
    type: '建筑与展陈设计',
    year: '2025',
    scope: 'Spatial Concept / Exhibition',
    description:
      '用建筑尺度、材质逻辑和动线叙事组织空间体验，让品牌视觉从屏幕延伸到实体场景。',
  },
  {
    title: 'Future Culture Poster',
    type: '海报视觉',
    year: '2025',
    scope: 'Poster / Typography',
    description: '以大字号、颗粒质感和强对比色建立未来文化活动的主视觉系列。',
  },
  {
    title: 'Synthetic Material Lab',
    type: '材质实验',
    year: '2024',
    scope: 'AI Material / Visual Research',
    description: '探索 AI 材质、微距纹理和动态光影，用于品牌物料和数字界面背景。',
  },
  {
    title: 'Spatial Wayfinding',
    type: '空间导视',
    year: '2024',
    scope: 'Wayfinding / Exhibition',
    description: '为展览空间建立信息层级、方向引导和材质化图形系统。',
  },
  {
    title: 'AI Fashion Visuals',
    type: 'AI 时尚视觉',
    year: '2024',
    scope: 'AI Campaign / Retouch',
    description: '结合 AI 人像、服装材质和光影后期，制作品牌形象大片概念。',
  },
  {
    title: 'Editorial Grid System',
    type: '版式系统',
    year: '2023',
    scope: 'Editorial / Layout',
    description: '为长内容和作品展示建立可扩展的栅格、字体层级和图像节奏。',
  },
  {
    title: 'Digital Installation',
    type: '数字装置',
    year: '2023',
    scope: 'Installation / Motion',
    description: '将空间、投影和品牌图形结合，构建沉浸式数字展示场景。',
  },
  {
    title: 'Luxury Visual Kit',
    type: '高端视觉套件',
    year: '2023',
    scope: 'Brand Kit / Social Assets',
    description: '为高端品牌建立社交媒体、KV、线下物料的统一视觉套件。',
  },
]

const strengths = [
  {
    icon: Palette,
    title: '视觉系统',
    text: '擅长建立高识别度的字体、色彩、版式和图形语言，确保品牌在不同触点中统一表达。',
  },
  {
    icon: Cpu,
    title: 'AI 工作流',
    text: '将 AI 图像生成、概念发散和视觉迭代纳入设计流程，提高创意密度与探索效率。',
  },
  {
    icon: Building2,
    title: '空间思维',
    text: '具备建筑设计背景，能从尺度、动线、结构和材质逻辑出发组织复杂视觉体验。',
  },
  {
    icon: PenTool,
    title: '品牌叙事',
    text: '把抽象定位转译成可感知的图像、语气和展示节奏，让作品更有记忆点。',
  },
]

const glowCardProps = {
  edgeSensitivity: 26,
  glowColor: '190 34 78',
  backgroundColor: 'rgba(9, 18, 20, 0.54)',
  borderRadius: 24,
  glowRadius: 34,
  glowIntensity: 0.72,
  coneSpread: 22,
  colors: ['#d7eeee', '#8aa4aa', '#f5f8f8'],
  fillOpacity: 0.28,
}

function App() {
  const [galleryOffset, setGalleryOffset] = useState(0)
  const [gallerySetWidth, setGallerySetWidth] = useState(1)
  const [galleryMetrics, setGalleryMetrics] = useState({
    paddingLeft: 0,
    step: 1,
    viewportWidth: 1,
  })
  const [isHoveringGallery, setIsHoveringGallery] = useState(false)
  const [isDraggingGallery, setIsDraggingGallery] = useState(false)
  const galleryTrackRef = useRef(null)
  const gallerySetWidthRef = useRef(1)
  const dragStartXRef = useRef(0)
  const dragStartOffsetRef = useRef(0)
  const galleryOffsetRef = useRef(0)

  useEffect(() => {
    const measure = () => {
      const track = galleryTrackRef.current
      if (!track) return
      const cards = track.querySelectorAll('.horizontal-project-card')
      const firstCard = cards[0]
      const nextSetCard = cards[projects.length]
      const fallbackWidth = Math.max(track.scrollWidth / 3, 1)
      const width = nextSetCard && firstCard
        ? Math.max(nextSetCard.offsetLeft - firstCard.offsetLeft, 1)
        : fallbackWidth
      const step = Math.max(width / projects.length, 1)
      gallerySetWidthRef.current = width
      setGallerySetWidth(width)
      setGalleryMetrics({
        paddingLeft: firstCard?.offsetLeft ?? 0,
        step,
        viewportWidth: window.innerWidth,
      })
    }

    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  useEffect(() => {
    galleryOffsetRef.current = galleryOffset
  }, [galleryOffset])

  useEffect(() => {
    let frame = 0

    const tick = () => {
      if (isHoveringGallery && !isDraggingGallery) {
        setGalleryOffset((value) => value - 0.45)
      }
      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [isHoveringGallery, isDraggingGallery])

  const handleGalleryPointerDown = (event) => {
    if (event.button !== 0) return
    setIsDraggingGallery(true)
    setIsHoveringGallery(true)
    dragStartXRef.current = event.clientX
    dragStartOffsetRef.current = galleryOffsetRef.current
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handleGalleryPointerMove = (event) => {
    if (!isDraggingGallery) return
    const delta = event.clientX - dragStartXRef.current
    setGalleryOffset(dragStartOffsetRef.current + delta)
  }

  const stopGalleryDrag = (event) => {
    setIsDraggingGallery(false)
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  const wrappedGalleryOffset = ((galleryOffset % gallerySetWidth) + gallerySetWidth) % gallerySetWidth
  const galleryTransform = `translate3d(${-gallerySetWidth + wrappedGalleryOffset}px, 0, 0)`
  const getGalleryCardStyle = (index) => {
    const translateX = -gallerySetWidth + wrappedGalleryOffset
    const cardCenter =
      galleryMetrics.paddingLeft +
      index * galleryMetrics.step +
      galleryMetrics.step / 2 +
      translateX
    const viewportCenter = galleryMetrics.viewportWidth / 2
    const normalized = Math.max(
      -1.35,
      Math.min(1.35, (cardCenter - viewportCenter) / (galleryMetrics.viewportWidth * 0.44)),
    )
    const distance = Math.min(Math.abs(normalized), 1)
    const curve = distance ** 0.86
    const scale = 0.72 + curve * 0.66
    const rotate = normalized * 24
    const y = -14 + curve * 48
    const z = -54 + curve * 144

    return {
      '--arc-y': `${y.toFixed(1)}px`,
      '--arc-rotate': `${rotate.toFixed(1)}deg`,
      '--arc-scale': scale.toFixed(3),
      '--arc-z': `${z.toFixed(1)}px`,
      opacity: (0.68 + curve * 0.32).toFixed(3),
    }
  }

  return (
    <main>
      <section className="hero-section" id="top">
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/hero-background.mp4" type="video/mp4" />
        </video>
        <div className="video-fallback" aria-hidden="true" />
        <div className="hero-overlay" aria-hidden="true" />

        <nav className="site-nav" aria-label="Primary navigation">
          <a className="brand-mark" href="#top" aria-label="Back to top">
            ZD
          </a>
          <div className="nav-links">
            <a href="#profile">About</a>
            <a href="#strengths">Services</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
          <a className="nav-contact" href={`mailto:${profile.email}`}>
            <Mail size={18} />
            Mail
          </a>
        </nav>

        <div className="hero-content">
          <div className="hero-glass-panel">
            <div className="hero-copy">
              <h1>
                <em>Not your</em>
                <span>regular</span>
                <span>portfolio</span>
              </h1>
              <p>
                Visual systems, AI-driven concepts, brand identity and spatial
                thinking shaped into quiet, memorable experiences.
              </p>
            </div>

            <BorderGlow
              {...glowCardProps}
              className="hero-side-card hero-side-card-primary glow-card"
              borderRadius={22}
              animated
            >
              <span>01</span>
              <p>visual / ai / brand / architecture</p>
              <ArrowUpRight size={24} />
            </BorderGlow>

            <BorderGlow
              {...glowCardProps}
              className="hero-side-card hero-side-card-secondary glow-card"
              borderRadius={22}
            >
              <span>02</span>
              <p>new works, selected systems, refined direction</p>
            </BorderGlow>

            <div className="hero-slider-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          </div>

          <a className="hero-contact-pill" href={`mailto:${profile.email}`}>
            Contact
            <ArrowUpRight size={18} />
          </a>
        </div>
      </section>

      <section className="profile-section section-shell" id="profile">
        <BorderGlow {...glowCardProps} className="portrait-panel glow-card" borderRadius={26}>
          <div className="portrait" aria-label="Designer portrait placeholder">
            <div className="portrait-glow" />
          </div>
          <div className="contact-strip">
            <span>{profile.location}</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
        </BorderGlow>

        <div className="profile-copy">
          <p className="section-kicker">Experience</p>
          <h2>{profile.title}</h2>
          <p>{profile.intro}</p>
          <div className="contact-list">
            <a href={`mailto:${profile.email}`}>
              <Mail size={18} />
              {profile.email}
            </a>
            <a href={`tel:${profile.phone.replaceAll(' ', '')}`}>
              <Phone size={18} />
              {profile.phone}
            </a>
          </div>
          <div className="stats-grid">
            {stats.map(([value, label]) => (
              <BorderGlow {...glowCardProps} className="stat-card glow-card" key={label} borderRadius={22}>
                <strong>{value}</strong>
                <span>{label}</span>
              </BorderGlow>
            ))}
          </div>
        </div>
      </section>

      <section className="projects-section horizontal-projects" id="projects">
        <div
          className={`horizontal-sticky ${isDraggingGallery ? 'is-dragging' : ''}`}
          onMouseEnter={() => setIsHoveringGallery(true)}
          onMouseLeave={() => {
            setIsHoveringGallery(false)
            setIsDraggingGallery(false)
          }}
          onPointerDown={handleGalleryPointerDown}
          onPointerMove={handleGalleryPointerMove}
          onPointerUp={stopGalleryDrag}
          onPointerCancel={stopGalleryDrag}
        >
          <div className="horizontal-header">
            <div>
              <p className="section-kicker">Selected Works</p>
              <h2>精选项目</h2>
            </div>
            <div className="project-counter">
              <span>01</span>
              <span>/</span>
              <span>{String(projects.length).padStart(2, '0')}</span>
            </div>
          </div>

          <div
            className="horizontal-track"
            ref={galleryTrackRef}
            style={{ transform: galleryTransform }}
          >
            {[...projects, ...projects, ...projects].map((project, index) => (
              <article
                className="horizontal-project-card"
                key={`${project.title}-${index}`}
                style={getGalleryCardStyle(index)}
              >
                <div className="project-card-top">
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.type}</p>
                  </div>
                  <span>{project.year}</span>
                </div>
                <div className="project-play" aria-hidden="true" />
                <div className="cover-volume">
                  <div className="cover-edge cover-edge-right" aria-hidden="true" />
                  <div className="cover-edge cover-edge-left" aria-hidden="true" />
                  <div className="horizontal-cover">
                    <div className="vinyl-disc" aria-hidden="true" />
                    <span>{String((index % projects.length) + 1).padStart(2, '0')}</span>
                    <strong>{project.title}</strong>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="strengths-section section-shell" id="strengths">
        <div className="section-heading">
          <p className="section-kicker">Capabilities</p>
          <h2>个人优势</h2>
        </div>
        <div className="strength-grid">
          {strengths.map(({ icon: Icon, title, text }) => (
            <BorderGlow {...glowCardProps} className="strength-card glow-card" key={title} borderRadius={22}>
              <Icon size={28} />
              <h3>{title}</h3>
              <p>{text}</p>
            </BorderGlow>
          ))}
        </div>
      </section>

      <section className="closing-section" id="contact">
        <BorderGlow {...glowCardProps} className="closing-inner glow-card" borderRadius={26}>
          <Sparkles size={30} />
          <p className="section-kicker">Contact</p>
          <h2>让下一个视觉系统，从一次清晰沟通开始。</h2>
          <div className="closing-actions">
            <a className="primary-action" href={`mailto:${profile.email}`}>
              发送邮件
              <ArrowUpRight size={20} />
            </a>
            <a className="ghost-action" href={`tel:${profile.phone.replaceAll(' ', '')}`}>
              电话联系
            </a>
          </div>
        </BorderGlow>
      </section>
    </main>
  )
}

export default App
