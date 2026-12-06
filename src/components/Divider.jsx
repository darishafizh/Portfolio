export default function Divider({ thin, light, style }) {
    const classes = [
        'divider',
        thin && 'divider--thin',
        light && 'divider--light',
    ].filter(Boolean).join(' ');
    return <div className={classes} style={style}/>;
}
