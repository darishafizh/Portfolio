export default function Experience({ items }) {
  return (
    <section className="section" id="experience" aria-labelledby="experience-title">
      <div className="section__body">
        <h2 className="section__title" id="experience-title">Experience</h2>
        <ol className="timeline">
          {items.map((job) => (
            <li key={job.id} className="timeline__item">
              <h3 className="timeline__place">{job.place}</h3>
              <p className="timeline__location">{job.location}</p>
              {job.roles.map(({ role, period, points }) => (
                <div key={role} className="timeline__role">
                  <h4>{role}</h4>
                  <p className="timeline__period">{period}</p>
                  {points && (
                    <ul className="timeline__points">
                      {points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
