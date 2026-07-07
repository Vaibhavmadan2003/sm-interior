'use client';
const About = () => (
  <section id="about" className="py-20 bg-white">
    <div className="container mx-auto px-4">
      <h2 className="text-4xl font-bold text-gray-800 mb-6 text-center">About <span className="text-amber-700">SM Interior</span> Ply & Decor</h2>
      <p className="text-gray-600 text-lg mb-6 text-center max-w-3xl mx-auto">Premium interior design and decor solutions in Dhanbad offering bedroom interiors, kitchen design, office spaces, wall panels, doors & windows, ceiling design, complete home interiors, and custom furniture solutions. Our expert team provides quality services at affordable prices.</p>
      <div className="grid md:grid-cols-4 gap-4 mt-12">
        <div className="bg-amber-50 p-6 rounded-lg text-center">
          <div className="text-3xl font-bold text-amber-700 mb-2">500+</div>
          <div className="text-gray-700 font-medium">Projects Done</div>
        </div>
        <div className="bg-amber-50 p-6 rounded-lg text-center">
          <div className="text-3xl font-bold text-amber-700 mb-2">5+</div>
          <div className="text-gray-700 font-medium">Years Experience</div>
        </div>
        <div className="bg-amber-50 p-6 rounded-lg text-center">
          <div className="text-3xl font-bold text-amber-700 mb-2">100%</div>
          <div className="text-gray-700 font-medium">Quality Service</div>
        </div>
        <div className="bg-amber-50 p-6 rounded-lg text-center">
          <div className="text-3xl font-bold text-amber-700 mb-2">5.0/5</div>
          <div className="text-gray-700 font-medium">Customer Rating</div>
        </div>
      </div>
    </div>
  </section>
);
export default About;
