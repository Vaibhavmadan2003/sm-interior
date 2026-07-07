'use client';
const Contact = () => (
  <section id="contact" className="py-20 bg-white">
    <div className="container mx-auto px-4">
      <h2 className="text-4xl font-bold text-center mb-12">Get in <span className="text-amber-700">Touch</span></h2>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-amber-50 p-6 rounded-lg">
            <p className="text-lg font-bold text-gray-800 mb-2">📞 Phone</p>
            <a href="tel:+918102741515" className="text-amber-700 font-semibold text-xl">+91 81027 41515</a>
          </div>
          <div className="bg-amber-50 p-6 rounded-lg">
            <p className="text-lg font-bold text-gray-800 mb-2">📍 Address</p>
            <p className="text-gray-600"><strong>Gold building, LINE bypass road, near Sadhana hospital, CCWO Colony, Dhanbad, Jharkhand 826001</strong></p>
          </div>
          <div className="bg-amber-50 p-6 rounded-lg">
            <p className="text-lg font-bold text-gray-800 mb-2">🕐 Hours</p>
            <p className="text-gray-600">Monday - Sunday: 10am - 8pm</p>
          </div>
          <div className="bg-amber-50 p-6 rounded-lg">
            <p className="text-lg font-bold text-gray-800 mb-2">✉️ Email</p>
            <a href="mailto:sanjaymahato2022@gmail.com" className="text-amber-700 font-semibold break-all">sanjaymahato2022@gmail.com</a>
          </div>
          <a href="https://wa.me/918102741515" className="inline-block bg-green-600 text-white px-8 py-3 rounded-full font-bold hover:bg-green-700">💬 WhatsApp</a>
        </div>
        <div className="bg-amber-50 p-8 rounded-lg">
          <h3 className="text-2xl font-bold mb-4">Get a Quote</h3>
          <form className="space-y-4">
            <input type="text" placeholder="Your Name" className="w-full px-4 py-2 border rounded-lg" required />
            <input type="email" placeholder="Your Email" className="w-full px-4 py-2 border rounded-lg" required />
            <input type="tel" placeholder="Your Phone" className="w-full px-4 py-2 border rounded-lg" required />
            <textarea placeholder="Tell us about your project" rows={4} className="w-full px-4 py-2 border rounded-lg" required></textarea>
            <button type="submit" className="w-full bg-amber-700 text-white py-3 rounded-lg font-bold hover:bg-amber-800">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  </section>
);
export default Contact;
