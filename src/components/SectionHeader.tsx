import ScrollReveal from './ScrollReveal'

interface SectionHeaderProps {
  label: string
  title: string
}

export default function SectionHeader({ label, title }: SectionHeaderProps) {
  return (
    <ScrollReveal>
      <div className="section-header" style={{ padding: 0 }}>
        <span className="section-header__label">{label}</span>
        <h2 className="section-header__title">{title}</h2>
      </div>
    </ScrollReveal>
  )
}
