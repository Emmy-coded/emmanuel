import { motion } from "framer-motion";

const ProjectsSection = () => {
  const projects = [
    {
      title: "Financial Fraud Detection — Academic Study",
      description:
        "Compared five supervised models on 10,000 synthetic transaction records for my final-year study. The thesis reports XGBoost ROC-AUC of 97.1% and recall of 92.3%. These are academic results on synthetic data, not results from the separate public demo.",
      technologies: ["Python", "SMOTE", "Model Evaluation"],
      type: "Undergraduate Research",
      status: "Completed",
      link: ""
    },
    {
      title: "Financial Fraud Detection — Public Demo",
      description:
        "Related four-model demonstration on 10,000 synthetic transactions using preprocessing, SMOTE and model evaluation under class imbalance.",
      technologies: ["Python", "Pandas", "Scikit-learn", "Machine Learning"],
      type: "Risk & Financial Analytics",
      status: "Completed",
      link: "https://github.com/Emmy-coded/fraud-detection"
    },
    {
      title: "Oil Price Forecasting",
      description:
        "Compares ARIMA and a naive forecasting baseline on simulated daily oil prices, evaluated using MAE, RMSE and MAPE.",
      technologies: ["Python", "Pandas", "Time Series", "Forecasting"],
      type: "Forecasting",
      status: "Completed",
      link: "https://github.com/Emmy-coded/energy-forecasting"
    },
    {
      title: "Predictive Maintenance",
      description:
        "Compares regression and ensemble methods for predicting remaining useful life using simulated machine sensor data.",
      technologies: ["Python", "Pandas", "Scikit-learn", "Predictive Modeling"],
      type: "Machine Learning",
      status: "Completed",
      link: "https://github.com/Emmy-coded/predictive-maintenance"
    },
    {
      title: "Oil Well Production Analytics",
      description:
        "Queries simulated monthly well-production data using SQLite. The repository includes a Streamlit interface for exploring field-level production rates and downtime rankings.",
      technologies: ["SQL", "SQLite", "Streamlit (project stack)", "Data Visualization"],
      type: "Analytics",
      status: "Completed",
      link: "https://github.com/Emmy-coded/SQL-dashboard"
    },
    {
      title: "Data Science Internship at NCAIR",
      description:
        "Internship experience practising data cleaning, exploratory analysis, SQL queries and foundational machine learning workflows.",
      technologies: ["AI/ML", "Data Science", "Research", "Python"],
      type: "Internship Experience",
      status: "Completed",
      link: ""
    }
  ];

  const upcomingProjects = [
    "Credit Risk / Default Prediction",
    "Web Scraping & Data Pipeline",
    "NLP / Text Classification",
    "AML / Transaction Monitoring"
  ];

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          className="text-4xl font-bold text-center mb-6 font-mono"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Featured Projects
        </motion.h2>

        <motion.p
          className="text-center text-muted-foreground max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Selected academic work and public portfolio examples across machine learning,
          forecasting, risk analytics, and data applications. The synthetic-data
          projects demonstrate methods rather than live deployment results.
        </motion.p>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
          }}
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
              }}
            >
              <motion.div
                className="bg-surface p-6 rounded-2xl border border-border h-full flex flex-col relative overflow-hidden group"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <span className="text-xs text-muted-foreground font-mono uppercase tracking-wide">
                    {project.type}
                  </span>
                  <span className="px-2 py-1 text-xs rounded-full bg-primary/20 text-primary shrink-0">
                    {project.status}
                  </span>
                </div>

                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>

                <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-surface-elevated text-xs rounded border border-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.link ? (
                    <motion.a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full py-2 text-sm text-center border border-border rounded-lg hover:bg-surface-elevated transition-colors group-hover:border-primary"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      View Project
                    </motion.a>
                  ) : (
                    <span className="block w-full py-2 text-sm text-center border border-border rounded-lg text-muted-foreground">
                      {project.type}
                    </span>
                  )}
                </div>

                <motion.div
                  className="absolute inset-0 bg-primary/5 pointer-events-none"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-12 bg-surface p-8 rounded-2xl border border-border max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-6">
            <span className="text-xs text-primary font-mono uppercase tracking-wide">
              In Development
            </span>
            <h3 className="text-2xl font-semibold mt-2 font-mono">Next Portfolio Builds</h3>
            <p className="text-muted-foreground mt-2">
              These are planned projects, not yet presented as completed work.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {upcomingProjects.map((project) => (
              <div
                key={project}
                className="px-4 py-3 bg-surface-elevated rounded-lg border border-border text-sm text-center"
              >
                {project}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p className="text-muted-foreground mb-6">
            Interested in collaborating on data science or machine learning projects?
          </p>
          <motion.a
            href="#contact"
            className="inline-block px-8 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-all"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Let's Work Together
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
