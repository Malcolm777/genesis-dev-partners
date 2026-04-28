export default function Home() {
  return (
    <main className="bg-white text-black">
      {/* Hero */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">
        <h1 className="text-5xl md:text-6xl font-semibold tracking-tight">
          Genesis Development Partners
        </h1>
        <p className="mt-6 max-w-xl text-lg text-gray-600">
          Building high-quality residential developments in Charlotte, NC.
        </p>
        <button className="mt-8 px-6 py-3 border border-black hover:bg-black hover:text-white transition">
          Partner With Us
        </button>
      </section>

      {/* About */}
      <section className="py-24 px-6 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold">What We Do</h2>
        <p className="mt-4 text-gray-600 leading-relaxed">
          We focus on ground-up residential development, including duplex and
          small multifamily projects designed for long-term value and strong
          investor returns.
        </p>
      </section>

      {/* Projects */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-semibold">Projects</h2>

          <div className="grid md:grid-cols-2 gap-8 mt-8">
            <div className="border p-6">
              <h3 className="font-medium">Charlotte Duplex (Planned)</h3>
              <p className="text-gray-600 mt-2">
                Ground-up duplex development targeting strong resale margins.
              </p>
            </div>

            <div className="border p-6">
              <h3 className="font-medium">Infill Development (Pipeline)</h3>
              <p className="text-gray-600 mt-2">
                Identifying off-market lots for future development projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-24 px-6 text-center">
        <h2 className="text-2xl font-semibold">Get in Touch</h2>
        <p className="text-gray-600 mt-4">
          Interested in partnering or learning more about upcoming projects?
        </p>
        <button className="mt-6 px-6 py-3 border border-black hover:bg-black hover:text-white transition">
          Contact
        </button>
      </section>
    </main>
  );
}