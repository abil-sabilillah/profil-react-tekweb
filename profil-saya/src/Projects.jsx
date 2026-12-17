import './Projects.css';

function Projects() {
  const proyekList = [
    {
      id: 1,
      nama: 'Halaman Profil React',
      deskripsi: 'Komponen terpisah dengan JSX dan CSS.',
      unggulan: true,
    },
    {
      id: 2,
      nama: 'Aplikasi Kasir Mini',
      deskripsi: 'Menghitung total belanja dan kembalian.',
      unggulan: false,
    },
    {
      id: 3,
      nama: 'Landing Page Kampus',
      deskripsi: 'Halaman informasi acara dan jadwal.',
      unggulan: false,
    },
  ];

  return (
    <section className="projects-box">
      <h2>Daftar Proyek</h2>
      <div className="projects-grid">
        {proyekList.map((proyek) => (
          <div key={proyek.id} className="project-item">
            <h3>{proyek.nama}</h3>
            <p>{proyek.deskripsi}</p>
            {/* Conditional rendering dengan ternary + inline style */}
            <span
              style={{
                fontSize: '0.8rem',
                fontWeight: 600,
                color: proyek.unggulan ? '#15803d' : '#64748b',
              }}
            >
              {proyek.unggulan ? '★ Unggulan' : '• Proyek'}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;