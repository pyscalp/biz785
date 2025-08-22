import SectionHeading from '../components/SectionHeading';
import { motion } from 'framer-motion';
import { Users, Heart, Globe } from 'lucide-react'; // Using valid icons

function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <SectionHeading
        title="Tentang Kami: Kisah di Balik Koneksi"
        subtitle="Mengenal Lebih Dekat"
      />

      <motion.section
        className="mb-16 bg-white p-8 rounded-lg shadow-lg"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
      >
        <motion.h3 className="text-3xl font-bold text-neutral-dark mb-6" variants={itemVariants}>
          Perjalanan Kami
        </motion.h3>
        <motion.p className="text-lg text-neutral-medium leading-relaxed mb-4" variants={itemVariants}>
          "Tentang Aku dan Kamu" lahir dari keyakinan kuat bahwa setiap individu berhak merasakan kebahagiaan dan kepuasan dalam hubungan mereka. Kami memulai perjalanan ini dengan misi untuk menyediakan bimbingan, dukungan, dan sumber daya yang diperlukan untuk membangun ikatan yang kuat, komunikasi yang efektif, dan pengalaman yang tak terlupakan.
        </motion.p>
        <motion.p className="text-lg text-neutral-medium leading-relaxed" variants={itemVariants}>
          Sejak awal, kami telah berkomitmen untuk pendekatan yang personal dan empatik, memahami bahwa setiap kisah "aku dan kamu" adalah unik. Kami bangga menjadi bagian dari perjalanan banyak pasangan dan individu dalam menemukan harmoni dan pertumbuhan.
        </motion.p>
      </motion.section>

      <SectionHeading
        title="Nilai-Nilai Inti Kami"
        subtitle="Pilar yang Membentuk Kami"
      />

      <motion.section
        className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
      >
        <motion.div className="text-center bg-white p-6 rounded-lg shadow-md" variants={itemVariants}>
          <Users size={64} className="text-primary mx-auto mb-4" />
          <h4 className="text-xl font-bold text-neutral-dark mb-2">Empati</h4>
          <p className="text-neutral-medium">Kami mendengarkan dengan hati, memahami perspektif unik setiap individu.</p>
        </motion.div>
        <motion.div className="text-center bg-white p-6 rounded-lg shadow-md" variants={itemVariants}>
          <Heart size={64} className="text-primary mx-auto mb-4" />
          <h4 className="text-xl font-bold text-neutral-dark mb-2">Integritas</h4>
          <p className="text-neutral-medium">Kami berkomitmen pada kejujuran dan kepercayaan dalam setiap interaksi.</p>
        </motion.div>
        <motion.div className="text-center bg-white p-6 rounded-lg shadow-md" variants={itemVariants}>
          <Globe size={64} className="text-primary mx-auto mb-4" />
          <h4 className="text-xl font-bold text-neutral-dark mb-2">Pertumbuhan</h4>
          <p className="text-neutral-medium">Kami mendorong pembelajaran dan pengembangan diri yang berkelanjutan.</p>
        </motion.div>
      </motion.section>

      <SectionHeading
        title="Tim Kami"
        subtitle="Wajah di Balik Layanan"
      />

      <motion.section
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
      >
        {/* Placeholder Team Members */}
        {[
          { name: 'Budi Santoso', role: 'Pendiri & Konsultan Utama' },
          { name: 'Dewi Lestari', role: 'Spesialis Perencanaan Acara' },
          { name: 'Rizky Pratama', role: 'Fasilitator Workshop' },
        ].map((member, index) => (
          <motion.div key={index} className="text-center bg-white p-6 rounded-lg shadow-md" variants={itemVariants}>
            <div className="w-32 h-32 rounded-full bg-primary-light mx-auto mb-4 flex items-center justify-center text-primary text-5xl font-bold">
              {member.name.charAt(0)}
            </div>
            <h4 className="text-xl font-bold text-neutral-dark mb-1">{member.name}</h4>
            <p className="text-primary-dark text-sm">{member.role}</p>
          </motion.div>
        ))}
      </motion.section>
    </div>
  );
}

export default About;