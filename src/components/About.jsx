export default function About({ paragraphs }) {
  return (
    <section className="section section--about" id="about" aria-labelledby="about-title">
      <div className="section__body">
        <h2 className="section__title" id="about-title">About</h2>
        <div className="about__story">
          {paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </div>
    </section>
  )
}
