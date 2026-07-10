import { skills } from '../data/skills.js'

export default function Skills() {
  return (
    <div className="skills-groups">
      {skills.map((group, i) => (
        <div className="skill-group" key={i}>
          <span className="skill-group-label">{group.group}</span>
          <div className="skill-chips">
            {group.items.map((item, j) => (
              <span className="skill-chip" key={j}>
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
