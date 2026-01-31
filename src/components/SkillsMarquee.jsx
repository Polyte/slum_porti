const SKILLS = [
  { name: 'Adobe Photoshop', icon: 'fab fa-adobe', color: '#31A8FF' },
  { name: 'Adobe Illustrator', icon: 'fab fa-adobe', color: '#FF9A00' },
  { name: 'Adobe After Effects', icon: 'fab fa-adobe', color: '#9999FF' },
  { name: 'Adobe Premiere Pro', icon: 'fab fa-adobe', color: '#9999FF' },
  { name: 'CorelDRAW', icon: 'fas fa-draw-polygon', color: '#F16322' },
  { name: 'Krita', icon: 'fas fa-paint-brush', color: '#3BABFF' },
  { name: 'DaVinci Resolve', icon: 'fas fa-film', color: '#FF3366' },
  { name: 'Figma', icon: 'fab fa-figma', color: '#F24E1E' },
];

function SkillItem({ skill }) {
  return (
    <div className="skill-item">
      <i className={skill.icon} style={{ color: skill.color }} aria-hidden />
      <span>{skill.name}</span>
    </div>
  );
}

export default function SkillsMarquee() {
  const track = [...SKILLS, ...SKILLS, ...SKILLS];
  return (
    <section className="skills-marquee">
      <div className="skills-marquee-inner">
        <div className="skills-track">
          {track.map((skill, i) => (
            <SkillItem key={`${skill.name}-${i}`} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
}
