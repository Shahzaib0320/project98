import Image from 'next/image'

export default function Home() {
  return (
    <main className="bg-white text-gray-900">

      {/* Hero Section */}
      <section className="min-h-screen grid md:grid-cols-2 items-center px-6 py-20 gap-16 max-w-7xl mx-auto">
        {/* Text */}
        <div>
          <h1 className="text-5xl font-bold leading-tight mb-6">
            Design that drives results.
          </h1>
          <p className="text-gray-600 text-lg mb-8">
            We build modern, scalable, and beautiful web experiences for startups, creators, and global brands.
          </p>
          <a
            href="/contact"
            className="inline-block px-6 py-3 bg-gray-900 text-white rounded-md hover:bg-gray-800 transition"
          >
            Start a Project →
          </a>
        </div>

        {/* Image */}
        <div className="relative w-full h-64 md:h-[450px] rounded-lg overflow-hidden">
          <Image
            src="/coding.avif"
            alt="Modern Web UI"
            layout="fill"
            objectFit="cover"
            className="rounded-lg"
            priority
          />
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-16">What We Do</h2>

        <div className="grid md:grid-cols-3 gap-12">
          {[
            {
              title: '💻 Web Development',
              desc: 'From landing pages to full SaaS platforms, we build fast and scalable web apps.',
            },
            {
              title: '🎨 Product Design',
              desc: 'Beautiful UI/UX with Figma to Tailwind workflows. Focused on user experience.',
            },
            {
              title: '🚀 Startup Launch',
              desc: 'We help founders bring ideas to life fast — MVPs, prototypes, and production-ready builds.',
            },
          ].map((item, i) => (
            <div key={i} className="space-y-3">
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gray-100 py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Let’s build something great together.</h2>
        <p className="text-gray-600 text-lg mb-6">
          Contact us and we’ll get back within 24 hours.
        </p>
        <a
          href="/contact"
          className="inline-block px-8 py-3 bg-gray-900 text-white rounded-md hover:bg-gray-800 transition"
        >
          Get in Touch
        </a>
      </section>
    </main>
  )
}
