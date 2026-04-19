const About = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10 w-full animate-fade-in">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-8 pb-4 border-b border-[#272727]">
        About Me
      </h1>

      <section className="mb-10">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-6">
          <img 
            src="/images/sai krishna.jpg" 
            alt="Profile Photo" 
            className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-[#272727] shadow-lg shrink-0"
          />
          <div>
            <h2 className="text-2xl font-semibold text-[#f1f1f1] mb-4">Introduction</h2>
            <p className="text-[#aaaaaa] leading-relaxed mb-4 text-base md:text-lg">
              Hello! I am <strong className="text-white font-medium">Devarla Venkata Siva Sai Krishna</strong>, a
              Computer Science student currently in my second year of B.Sc in
              Computer Science at <strong className="text-white font-medium">BITS Pilani</strong>, pursuing the program
              through the <strong className="text-white font-medium">NxtWave Institute of Advanced Technologies</strong>.
            </p>
          </div>
        </div>

        <p className="text-[#aaaaaa] leading-relaxed mb-4 text-base md:text-lg">
          I am passionate about software development and enjoy building modern
          web applications that combine strong functionality with a smooth user
          experience. My journey into programming began with learning the core
          web technologies such as HTML, CSS, and JavaScript, which helped me
          understand how web applications work.
        </p>

        <p className="text-[#aaaaaa] leading-relaxed text-base md:text-lg">
          As I continued learning, I developed a strong interest in full-stack
          development where I can design both frontend interfaces and backend
          logic that power real applications.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-[#f1f1f1] mb-6 border-b border-[#272727] pb-2 inline-block">Technical Background</h2>

        <h3 className="text-lg font-medium text-white mb-3">Core Web Technologies</h3>
        <ul className="list-disc list-inside text-[#aaaaaa] space-y-2 mb-6 ml-2 marker:text-[#606060]">
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
        </ul>

        <h3 className="text-lg font-medium text-white mb-3">Full Stack Development</h3>
        <ul className="list-disc list-inside text-[#aaaaaa] space-y-2 mb-6 ml-2 marker:text-[#606060]">
          <li>React.js</li>
          <li>Next.js</li>
          <li>Python Flask</li>
          <li>MERN Stack (MongoDB, Express, React, Node.js)</li>
        </ul>

        <h3 className="text-lg font-medium text-white mb-3">Programming Languages</h3>
        <ul className="list-disc list-inside text-[#aaaaaa] space-y-2 mb-6 ml-2 marker:text-[#606060]">
          <li>C++</li>
          <li>JavaScript</li>
          <li>Python</li>
        </ul>

        <p className="text-[#aaaaaa] leading-relaxed text-base md:text-lg mt-4 bg-[#121212] p-5 rounded-xl border border-[#272727]">
          I am also exploring modern technologies such as Large Language Models
          (LLMs), Generative AI, and AI-powered developer tools. These
          technologies are shaping the future of software development, and I am
          interested in learning how they can be integrated into real
          applications.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-[#f1f1f1] mb-6 border-b border-[#272727] pb-2 inline-block">Projects</h2>

        <ul className="space-y-4 text-[#aaaaaa] ml-2 list-none">
          <li className="pl-4 border-l-2 border-[#3ea6ff] hover:bg-[#121212] p-3 rounded-r-lg transition-colors">
            <strong className="text-[#3ea6ff] font-medium block mb-1 text-lg">Tasty Kitchen</strong> 
            A React-based food ordering interface focusing on UI design and component structure.
          </li>

          <li className="pl-4 border-l-2 border-[#3ea6ff] hover:bg-[#121212] p-3 rounded-r-lg transition-colors">
            <strong className="text-[#3ea6ff] font-medium block mb-1 text-lg">Blogs Application</strong> 
            Built using Next.js to explore server-side rendering and dynamic routing.
          </li>

          <li className="pl-4 border-l-2 border-[#3ea6ff] hover:bg-[#121212] p-3 rounded-r-lg transition-colors">
            <strong className="text-[#3ea6ff] font-medium block mb-1 text-lg">E-Commerce Website</strong> 
            A Next.js project implementing product listings, routing, and e-commerce UI components.
          </li>

          <li className="pl-4 border-l-2 border-[#3ea6ff] hover:bg-[#121212] p-3 rounded-r-lg transition-colors">
            <strong className="text-[#3ea6ff] font-medium block mb-1 text-lg">Game Purchasing Website</strong> 
            A MERN stack project where users can browse and explore different games while learning how frontend and backend communicate.
          </li>

          <li className="pl-4 border-l-2 border-[#3ea6ff] hover:bg-[#121212] p-3 rounded-r-lg transition-colors">
            <strong className="text-[#3ea6ff] font-medium block mb-1 text-lg">YouTube Clone</strong> 
            My current project where I built a video browsing platform using React, Express, and the YouTube API. It includes features like video search, category pages, watch page with suggested videos, and responsive UI.
          </li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-[#f1f1f1] mb-4">Interests in Development</h2>
        <p className="text-[#aaaaaa] leading-relaxed mb-4 text-base md:text-lg">
          I enjoy working on both frontend and backend development depending on
          project requirements. My goal is to build applications that are both
          functional and user-friendly.
        </p>

        <p className="text-[#aaaaaa] leading-relaxed text-base md:text-lg">
          I also enjoy exploring modern technologies and understanding how new
          tools can improve development workflows and productivity.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-[#f1f1f1] mb-4">Technical Interests & Hobbies</h2>

        <ul className="list-disc list-inside text-[#aaaaaa] space-y-2 ml-2 marker:text-[#606060]">
          <li>Exploring new technologies and development tools</li>
          <li>Watching educational and fact-based content</li>
          <li>Exploring new AI tools and innovations</li>
          <li>Learning about filmmaking and creative production techniques</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-[#f1f1f1] mb-4">Future Goals</h2>
        <div className="bg-[#121212] border border-[#272727] rounded-xl p-6 space-y-4 shadow-md">
          <p className="text-[#aaaaaa] leading-relaxed text-base md:text-lg">
            As I continue my journey in computer science, I aim to deepen my
            knowledge in full-stack development, AI technologies, and scalable
            software systems.
          </p>

          <p className="text-[#aaaaaa] leading-relaxed text-base md:text-lg">
            My goal is to build impactful applications that solve real-world
            problems and contribute to meaningful projects in the technology
            ecosystem.
          </p>

          <p className="text-[#aaaaaa] leading-relaxed text-base md:text-lg">
            I believe continuous learning and experimentation are key to becoming
            a better developer, and I am always excited to explore new ideas and
            technologies.
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;