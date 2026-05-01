import { motion } from "framer-motion";

function Projects() {
  const projects = [
    {
      title: "DadBot",
      desc: "AI chatbot replicating personality with voice."
    },
    {
      title: "RAG Knowledge Agent",
      desc: "Chat with uploaded documents using vector search."
    },
    {
      title: "Social Debate App",
      desc: "Debate-first social platform with community features."
    },
    {
      title: "Echo",
      desc: "AI emotional wellness assistant."
    }
  ];

  return (
    <div className="page">
      <motion.h1
        className="project-heading"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Selected Work
      </motion.h1>

      <div className="grid">
        {projects.map((item, i) => (
          <motion.div
            className="project-card"
            key={i}
            whileHover={{ y: -10, scale: 1.02 }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <h2>{item.title}</h2>
            <p>{item.desc}</p>
            <p>Project details available on request.</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
