import './About.css';

function About() {
  const bio =
    'Saya sedang belajar membangun aplikasi web modern menggunakan React dan CSS.';
  const skills = ['HTML', 'CSS', 'JavaScript'];
  const tampilkanSkills = skills.length > 0;

  return (
    <section className="about-box">
      <h2>Tentang Saya</h2>
      <p style={{ lineHeight: 1.6, color: '#322828ff' }}>{bio}</p>

      {/* Conditional rendering dengan && */}
      {tampilkanSkills && (
        <ul className="skills-wrap">
          {/* List rendering dengan .map() dan key */}
          {skills.map((skill, index) => (
            <li key={index} className="skill-pill">
              {skill}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default About;