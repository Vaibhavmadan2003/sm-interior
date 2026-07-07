'use client';
const Services = () => {
  const services = [
    { icon: '🛏️', title: 'Bedroom Interior', desc: 'Luxurious bedroom designs with premium finishes' },
    { icon: '🍳', title: 'Kitchen Design', desc: 'Modern kitchen solutions with efficient layouts' },
    { icon: '💼', title: 'Office Interior', desc: 'Professional office spaces for productivity' },
    { icon: '🚪', title: 'Doors & Windows', desc: 'Premium installations for durability' },
    { icon: '🎨', title: 'Wall Panels', desc: 'Decorative and functional wall solutions' },
    { icon: '✨', title: 'Ceiling Design', desc: 'Stunning ceiling designs that elevate' },
    { icon: '🏠', title: 'Complete Interior', desc: 'End-to-end interior design solutions' },
    { icon: '🪑', title: 'Furniture Solutions', desc: 'Custom furniture tailored to your needs' },
  ];
  return (
    <section id="services" className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-4">Our <span className="text-amber-700">Services</span></h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {services.map((s, i) => (
            <div key={i} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
              <div className="text-5xl mb-3">{s.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{s.title}</h3>
              <p className="text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Services;
