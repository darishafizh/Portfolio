interface DividerProps {
  thin?: boolean
  light?: boolean
  style?: React.CSSProperties
}

export default function Divider({ thin, light, style }: DividerProps) {
  const classes = [
    'divider',
    thin && 'divider--thin',
    light && 'divider--light',
  ].filter(Boolean).join(' ')

  return <div className={classes} style={style} />
}
