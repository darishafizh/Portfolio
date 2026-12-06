import { getServices, getSkills, getExperiences } from '../../seed'
import HomeClient from './HomeClient'

export default function HomePage() {
  return (
    <HomeClient
      services={getServices()}
      skills={getSkills()}
      experiences={getExperiences()}
    />
  )
}
