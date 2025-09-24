export default function Contact() {
  return (
    <section className="text-center">
      <h2 className="text-4xl font-bold mb-8 text-blue-700">Contact Us</h2>
      <form className="space-y-4 max-w-md mx-auto backdrop-blur-lg bg-white/50 p-8 rounded-2xl shadow-lg">
        <input
          type="text"
          placeholder="Apna Naam"
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
        <input
          type="email"
          placeholder="Apna Email"
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
        <textarea
          placeholder="Apna Message"
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
          rows={4}
        ></textarea>
        <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-lg shadow hover:scale-105 transition">
          Send Message
        </button>
      </form>
    </section>
  );
}
