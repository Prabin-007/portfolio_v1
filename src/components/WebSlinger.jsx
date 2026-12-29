import { useActiveSection } from '../hooks/useActiveSection.js'

// Guide: the user's own pixel-art boy in a black hoodie (public/guide.png).
// He sits in the top-right corner and comments on whichever section you view.

// One line per section, "spoken" by the guide as you pass it.
const LINES = {
  top: "Scroll down — I'll show you around.",
  about: "Here's who you're dealing with.",
  projects: 'Stuff I have actually shipped.',
  experience: "Where I've shipped and led.",
  skills: 'The tools in my belt.',
  exploring: 'What I am leveling up next.',
  education: 'Where I am learning the craft.',
  hobbies: 'What I do when I log off.',
  contact: 'Lets Connect.',
}
const IDS = Object.keys(LINES)

export default function WebSlinger() {
  const section = useActiveSection(IDS) || 'top'

  return (
    <div className="slinger">
      <div className="slinger__body" aria-hidden="true">
        <img src="/guide.png" alt="" className="slinger__img" />
      </div>
      <div className="slinger__bubble" key={section} role="status" aria-live="polite">
        {LINES[section]}
      </div>
    </div>
  )
}
