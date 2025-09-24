export default function Services() {
  return (
    <section className="text-center">
      <h2 className="text-4xl font-bold mb-8 text-pink-700">Our Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { title: "🌐 Web Development", text: "Fast, scalable, aur stylish websites." },
          { title: "🎨 UI/UX Design", text: "Modern aur beautiful user experience." },
          { title: "🚀 Branding", text: "Premium branding aur creative identity." },
        ].map((service, i) => (
          <div
            key={i}
            className="backdrop-blur-lg bg-white/50 p-6 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 transition"
          >
            <h3 className="font-semibold text-xl mb-3">{service.title}</h3>
            <p className="text-gray-700">{service.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
