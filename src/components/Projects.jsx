export default function Projects() {
  return (
    <section id="projects" className="bg-gray-900 py-20">
      <h2 className="text-3xl font-bold text-center mb-10">Projects</h2>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6 px-6">
        <div className="bg-gray-800 p-5 rounded-lg">
          <h3 className="font-semibold">Multi-Restaurant Delivery</h3>
          <p className="text-gray-400 text-sm">Laravel + React</p>
        </div>

        <div className="bg-gray-800 p-5 rounded-lg">
          <h3 className="font-semibold">Social Media Platform</h3>
          <p className="text-gray-400 text-sm">Node.js + MongoDB</p>
        </div>
      </div>
    </section>
  );
}
