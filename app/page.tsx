const projects = [
  {
    title: "Personal Portfolio",
    description:
      "Designed and developed my personal portfolio to showcase my projects, skills, and accomplishments as I continue growing as a software developer.",
    tags: ["Next.js", "Tailwind CSS", "TypeScript"],
    github: "https://github.com/anitaambrose28-del/Portfolio",
  },
  {
    title: "Professor Dotu: An AI Tutor",
    description:
      "A local-first AI study helper that lets students upload course PDFs, ask questions about their material, and receive grounded answers with page references using retrieval-augmented generation.",
    tags: ["Next.js", "FastAPI", "Python", "RAG", "ChromaDB"],
    github: "https://prof-dotu.vercel.app/",
  },
  {
    title: "UPEI SMCSS Website",
    description:
      "A campus community website for UPEI's Society for Math, Computing and Statistics, providing information about the society, events, resources, and locker rentals.",
    tags: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    github: "https://smcs-website-lime.vercel.app/",
  },
];

const skills = [
  {
    category: "Languages",
    items: ["Python", "TypeScript",  "Java"],
  },
  {
    category: "Frameworks & Libraries",
    items: [
      "Next.js",
      "React",
      "FastAPI",
      "Tailwind CSS",
      "NumPy",
      "Pandas",
      "Scikit-learn",
      "Matplotlib",
      "Sentence Transformers",
      "PyMuPDF",
      "ChromaDB",
      "RAG",
      "Jupyter Notebook",
    ],
  },
  {
    category: "Tools",
    items: [
      "VS Code",
      "GitHub",
      "Jupyter",
      "Google Colab",
      "Anaconda",
      "Tableau",
      "Kaggle",
      "Ollama",
    ],
  },
];

const education = [
  {
    school: "University of Prince Edward Island",
    degree: "Bachelor of Science in Computer Science",
    minor: "Minor in Business Administration",
    date: "2025 - Present",
    status: "Current Second Year",
  },
  {
    school: "University of Prince Edward Island",
    degree: "Dean's List — Computer Science",
    date: "2025 - 2026",
    status: "Academic Honours",
  },

  {
    school: "University of Waterloo",
    degree: "Python for Machine Learning Certificate",
    certificate: "/Certificate.pdf",
    about: `
• Developed proficiency in Python for machine learning and data analysis applications.

• Applied NumPy and Pandas to clean, manipulate, and analyze structured datasets.

• Performed data preprocessing and feature engineering to prepare data for machine learning models.

• Built and evaluated introductory machine learning models using Scikit-learn.

• Created data visualizations with Matplotlib to identify trends and communicate insights.
`,
    date: "2026",
    status: "Completed",
  },
];

export default function Home() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl bg-black px-4 py-10 sm:px-6 sm:py-16">

      {/* HERO */}
      <section className="mb-16 sm:mb-28">

        <p className="mb-3 text-sm font-medium text-green-400">
          Available for internships
        </p>

        <h1 className="mb-6 text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
          About Me
        </h1>

        <p className="mb-8 max-w-2xl text-base leading-7 text-zinc-400 sm:mb-10 sm:text-lg sm:leading-8">
          My name is Chisom Anita Ambrose, an undergraduate Computer Science
          student at the University of Prince Edward Island. I am passionate
          about AI software engineering, machine learning, and full-stack
          development. I am constantly learning, building projects, and seeking
          opportunities to grow and apply my skills.
        </p>


        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">

          <a
            href="https://github.com/anitaambrose28-del"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full rounded-full bg-pink-200 px-5 py-3 text-center font-medium text-green-900 hover:bg-pink-300 sm:w-auto"
          >
            GitHub ↗
          </a>


          <a
            href="https://www.linkedin.com/in/anita-c-ambrose-940788407"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full rounded-full bg-pink-200 px-5 py-3 text-center font-medium text-green-900 hover:bg-pink-300 sm:w-auto"
          >
            LinkedIn ↗
          </a>


          <a
            href="mailto:anitaambrose28@gmail.com"
            className="w-full rounded-full bg-pink-200 px-5 py-3 text-center font-medium text-green-900 hover:bg-pink-300 sm:w-auto"
          >
            Email ↗
          </a>


          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full rounded-full bg-pink-200 px-5 py-3 text-center font-medium text-green-900 hover:bg-pink-300 sm:w-auto"
          >
            Resume ↗
          </a>

        </div>

      </section>


      {/* PROJECTS */}
      <section id="projects" className="mb-16 sm:mb-28">

        <h2 className="mb-2 text-2xl font-semibold text-white sm:text-3xl">
          Projects
        </h2>

        <p className="mb-10 text-zinc-500">
          A few things I&apos;ve been building.
        </p>


        <div className="grid gap-6 md:grid-cols-2">

          {projects.map((project) => (

            <div
              key={project.title}
              className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5 hover:border-green-300 sm:p-6"
            >

              <h3 className="mb-3 text-xl font-semibold text-white">
                {project.title}
              </h3>


              <p className="mb-6 text-sm leading-7 text-zinc-400">
                {project.description}
              </p>


              <div className="mb-6 flex flex-wrap gap-2">

                {project.tags.map((tag) => (

                  <span
                    key={tag}
                    className="rounded-full bg-pink-200 px-3 py-1 text-xs font-medium text-green-900"
                  >
                    {tag}
                  </span>

                ))}

              </div>


              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-green-300 hover:text-green-100"
              >
                View Project ↗
              </a>


            </div>

          ))}

        </div>

      </section>
      
      {/* SKILLS */}
      <section id="skills" className="mb-16 sm:mb-28">

        <h2 className="mb-2 text-2xl font-semibold text-white sm:text-3xl">
          Skills
        </h2>

        <p className="mb-10 text-zinc-500">
          Languages, frameworks, and tools I use.
        </p>


        <div className="grid gap-6 md:grid-cols-3">

          {skills.map((group) => (

            <div
              key={group.category}
              className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5 sm:p-6"
            >

              <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-green-300">
                {group.category}
              </h3>


              <div className="flex flex-wrap gap-3">

                {group.items.map((skill) => (

                  <span
                    key={skill}
                    className="rounded-full bg-pink-200 px-3 py-1 text-sm font-medium text-green-900"
                  >
                    {skill}
                  </span>

                ))}

              </div>

            </div>

          ))}

        </div>

      </section>



      {/* EDUCATION */}
      <section id="education" className="mb-16 sm:mb-28">

        <h2 className="mb-2 text-2xl font-semibold text-white sm:text-3xl">
          Education & Certifications
        </h2>

        <p className="mb-12 text-zinc-500">
          My academic journey and professional development.
        </p>



        <div className="space-y-10">

          {education.map((item) => (

            <div
              key={item.school + item.degree}
              className="relative rounded-2xl border border-zinc-800 bg-zinc-900 p-5 sm:p-8"
            >

              <div className="absolute left-0 top-0 h-full w-1 rounded-l-2xl bg-green-300"></div>


              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">


                <div className="flex-1">


                  <h3 className="text-xl font-semibold text-white sm:text-2xl">
                    {item.school}
                  </h3>



                  {/* Certificate link */}
                  {item.certificate ? (

                    <a
                      href={item.certificate}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-lg font-medium text-green-300 hover:text-green-100 hover:underline"
                    >
                      {item.degree} ↗
                    </a>

                  ) : (

                    <p className="mt-2 text-lg font-medium text-green-300">
                      {item.degree}
                    </p>

                  )}




                  {item.minor && (

                    <p className="mt-2 text-zinc-400">
                      {item.minor}
                    </p>

                  )}




                  {item.about && (

                    <p className="mt-5 whitespace-pre-line leading-7 text-zinc-400">
                      {item.about}
                    </p>

                  )}




                  <div className="mt-5">

                    <span className="rounded-full bg-pink-200 px-3 py-1 text-sm font-medium text-green-900">
                      {item.status}
                    </span>

                  </div>



                </div>




                <div className="text-sm font-medium text-zinc-500 md:text-right">

                  {item.date}

                </div>



              </div>


            </div>


          ))}


        </div>


      </section>




      {/* FOOTER */}
      <footer className="border-t border-zinc-800 pt-8 text-center">


        <p className="text-sm text-zinc-500">
          © {new Date().getFullYear()} Chisom Anita Ambrose
        </p>



        <div className="mt-4 flex flex-wrap justify-center gap-4 sm:gap-6">


          <a
            href="https://github.com/anitaambrose28-del"
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-300 hover:text-green-100"
          >
            GitHub
          </a>



          <a
            href="https://www.linkedin.com/in/anita-c-ambrose-940788407"
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-300 hover:text-green-100"
          >
            LinkedIn
          </a>




          <a
            href="mailto:anitaambrose28@example.com"
            className="text-green-300 hover:text-green-100"
          >
            Email
          </a>



        </div>


      </footer>


    </main>
  );
}
