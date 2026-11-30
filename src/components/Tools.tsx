import { motion } from "framer-motion";
import { Code2, Database, Server } from "lucide-react";

const tools = [
  {
    name: "Visual Studio",
    category: "Development IDE",
    description: "Building and debugging .NET applications.",
    icon: Code2,
    symbol: "VS",
  },
  {
    name: "Apache NetBeans",
    category: "Java IDE",
    description: "Developing and working with Java projects.",
    icon: Code2,
    symbol: "NB",
  },
  {
    name: "Microsoft SQL Server",
    category: "Database Management",
    description: "Managing relational databases and SQL queries.",
    icon: Database,
    symbol: "SQL",
  },
  {
    name: "IIS",
    category: "Web Server",
    description: "Hosting and managing ASP.NET web applications.",
    icon: Server,
    symbol: "IIS",
  },
];

export default function Tools() {
  return (
    <section className="section section-muted tools-section" id="tools">
      <div className="container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-kicker">DEVELOPMENT ENVIRONMENT</span>
          <h2>Tools I <span className="gradient-text">work with</span></h2>
          <p>Software and platforms I use while developing, managing and deploying applications.</p>
        </motion.div>

        <div className="tools-grid">
          {tools.map((tool, index) => {
            const Icon = tool.icon;

            return (
              <motion.article
                className="tool-card glass-card"
                key={tool.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -7 }}
              >
                <div className="tool-card-top">
                  <span className="tool-symbol" aria-hidden="true">{tool.symbol}</span>
                  <span className="tool-icon"><Icon size={19} strokeWidth={1.8} /></span>
                </div>
                <h3>{tool.name}</h3>
                <span className="tool-category">{tool.category}</span>
                <p>{tool.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
