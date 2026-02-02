
"use client"
import React, { useState, useEffect, useRef } from 'react';
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Home, Wifi, Utensils, Shield, MapPin, Phone, Mail, Clock, Zap, Wind, Droplet, Car, Train, Users, Check, Star, ChevronDown, Menu, X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);
export default function ChennaiPGLanding() {
  const [activeRoom, setActiveRoom] = useState(0);
  const [activeFAQ, setActiveFAQ] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const mapWrapRef = useRef<HTMLDivElement>(null);

  const rooms = [
    { type: "Single Occupancy", price: "₹8,000", features: ["Private Room", "AC/Non-AC", "Attached Bathroom", "Study Table"] },
    { type: "Double Sharing", price: "₹7,500", features: ["Shared Room", "AC Available", "Common Bathroom", "Storage Space"] },
    { type: "Triple Sharing", price: "₹6,000", features: ["Shared Room", "Non-AC", "Common Bathroom", "Budget Friendly"] }
  ];

  const amenities = [
    { icon: <Wifi />, title: "High Speed WiFi", desc: "100 Mbps fiber connection" },
    { icon: <Utensils />, title: "Hygienic Meals", desc: " Meals daily + Milk" },
    { icon: <Shield />, title: "24/7 Security", desc: "CCTV access" },
    { icon: <Zap />, title: "Power Backup", desc: "Uninterrupted electricity" },
    { icon: <Wind />, title: "AC Rooms", desc: "Climate controlled spaces" },
    { icon: <Droplet />, title: "Water Purifier", desc: "RO filtered water 24/7" },
    { icon: <Car />, title: "Parking", desc: "Secure bike/car parking" },
    { icon: <Users />, title: "Common Area", desc: "TV lounge & recreation" }
  ];

  const testimonials = [
    {
      name: "Deepak", role: "Software Engineer", rating: 5, text: "  The location was perfect, close to all the major attractions in Vadapalani and well- connected to public transportation.The facilities were clean and modern, with everything I needed for a comfortable stay.The security measures at the hostel made me feel safe and secure."
    },
    { name: "Abinanthan", role: "Software Engineer", rating: 5, text: "I had a wonderful stay at this hostel, which provided a cozy atmosphere and excellent amenities for budget travelers. The rooms were well-maintained and the bed`s were incredibly comfortable, ensured a good night`s sleep. The staff was friendly and went out for their way to offer helpful recommendation for exploring the city. The common areas were vibrant, making it easy to meet other travelers and share experience. Additionally, the location was unbeatable, with plenty of shops, restaurants, and attractions within walking distance. Overall, it was a fantastic value for money, and I would highly recommend it to anyone visiting the area." },
    { name: "Marikrishnan", role: "Lawyer", rating: 5, text: "I would highly recommend this hostel to anyone looking for a clean, affordable, and comfortable place to stay in Vadapalani." }
  ];

  const faqs = [
    { q: "What is included in the rent?", a: "Rent includes accommodation,  Meals daily, WiFi, electricity, water, housekeeping, and laundry services." },
    { q: "Is there a security deposit required?", a: "Yes, we require a refundable security deposit of ₹10,000 for single occupancy and ₹8,000 for sharing rooms." },
    { q: "What are the food timings?", a: "Breakfast: 7:30-9:30 AM, Lunch: 12:30-2:30 PM, Dinner: 7:30-9:30 PM. Snacks available in the evening." },
    { q: "Are visitors allowed?", a: "Visitors are allowed in the common area until 8 PM with prior intimation to management." },
    { q: "What about notice period?", a: "A 30-day notice period is required before vacating. Security deposit will be refunded after room inspection." }
  ];


  const sections = [
    {
      title: "Near IT Parks & Offices",
      desc: "Located close to major Hotels, reducing daily commute time.",
      img: "/Images/n-4.png",
      bg: "bg-[#f2ecff]",
    },
    {
      title: "Vadapalani Metro station",
      desc: " Easy access to bus stops, metro stations, and main roads for hassle - free travel.",
      img: "/Images/n-2.png",
      bg: "bg-[#fff3c4]",
    },
    {
      title: "Near by Theaters",
      desc: "Easy access to walking Distance.",
      img: "/Images/n-1.png",
      bg: "bg-white",
    },
    {
      title: "Near Vadapalani Murugan Temple",
      desc: "Located just minutes away from the famous Vadapalani Murugan Temple, offering a peaceful and spiritual environment along with easy access to nearby amenities.",
      img: "/Images/n-6.png",
      bg: "bg-[#fff3c4]",
    },
    {
      title: "Near Forum Mall",
      desc: "Located within walking distance, offering easy access to shopping, dining, and entertainment.",
      img: "/Images/g1.jpg",
      bg: "bg-white",
    },
  ];
  /* ===============================
     CANVAS PARTICLES
  =============================== */
  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    let particles: any[] = [];
    let animationFrameId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = sectionRef.current?.offsetHeight || 600;
    };

    const createParticles = () => {
      particles = [];
      for (let i = 0; i < 80; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: Math.random() * 2 + 1,
          dx: (Math.random() - 0.5) * 0.5,
          dy: (Math.random() - 0.5) * 0.5,
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.x += p.dx;
        p.y += p.dy;

        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,165,0,0.25)";
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    resize();
    createParticles();
    draw();

    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  /* ===============================
     GSAP ANIMATIONS
  =============================== */
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(contentRef.current, {
        x: -100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      gsap.from(mapWrapRef.current, {
        scale: 0.9,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);


  return (
    <div className="bg-gray-50" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
      <nav className="bg-white shadow-md fixed w-full top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Home className="text-orange-500" size={32} />
              <span className="text-2xl font-bold text-gray-800">Brindhavanam<span className="text-orange-500">PG</span></span>
            </div>

            <div className="hidden md:flex space-x-8">
              {['Home', 'Rooms', 'Amenities', 'Location', 'Pricing', 'Contact'].map(item => (
                <a key={item} href={`#${item.toLowerCase()}`} className="text-gray-700 hover:text-orange-500 transition-colors font-medium">
                  {item}
                </a>
              ))}
            </div>

            <button className="hidden md:block bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-2.5 rounded-full font-semibold hover:shadow-lg transition-all">
              Book Now
            </button>

            <button className="md:hidden text-gray-700" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-3">
              {['Home', 'Rooms', 'Amenities', 'Location', 'Pricing', 'Contact'].map(item => (
                <a key={item} href={`#${item.toLowerCase()}`} className="block text-gray-700 hover:text-orange-500 transition-colors font-medium py-2">
                  {item}
                </a>
              ))}
              <Link
                href="tel:+9840234475"
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-2.5 rounded-full font-semibold inline-block text-center hover:opacity-90 cursor-pointer"
              >
                Book Now
              </Link>
            </div>
          )}
        </div>
      </nav>

      <section id="home" className="pt-20 bg-gradient-to-br from-orange-50 via-white to-gray-50">
        <div className="container mx-auto px-4 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                Premium PG & Hostel in Chennai
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Your Home Away From <span className="text-orange-500">Home</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Experience premium living with world-class amenities, hygienic food, and a vibrant community. Perfect for working professionals and students in Chennai.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="tel:+9840234475"
                  className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl transition-all transform hover:scale-105"
                >
                  Schedule a Visit -- call Now
                </Link>
                <Link
                  href="https://wa.me/9840234475"
                  className="bg-white text-gray-800 px-8 py-4 rounded-full font-semibold text-lg border-2 border-gray-300 hover:border-orange-500 hover:text-orange-500 transition-all"
                >
                  Chat Now-- WhatsApp
                </Link>
              </div>
              <div className="flex flex-wrap gap-8 mt-12">
                <div>
                  <div className="text-3xl font-bold text-orange-500">1000+</div>
                  <div className="text-gray-600">Happy Residents</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-orange-500">4.8★</div>
                  <div className="text-gray-600">Google Rating</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-orange-500">15+</div>
                  <div className="text-gray-600">Amenities</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-orange-400 to-orange-600 rounded-3xl h-96 transform rotate-3 absolute inset-0 opacity-20"></div>
              <Image
                src="/Images/a.jpg"
                alt="PG Room"
                width={600}
                height={400}
                className="rounded-3xl shadow-2xl relative z-10 w-full h-96 object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Why Choose Brindhavanam?</h2>
            <p className="text-lg text-gray-600">We provide more than just accommodation—we create a lifestyle that supports your professional and personal growth.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Strategic Location", desc: "Located in prime areas of Chennai with easy access to IT parks, colleges, and transport hubs.", icon: <MapPin size={40} /> },
              { title: "Premium Infrastructure", desc: "Modern architecture with spacious rooms, quality furnishing, and contemporary interiors.", icon: <Home size={40} /> },
              { title: "Professional Management", desc: "Experienced staff ensuring smooth operations, quick maintenance, and resident satisfaction.", icon: <Users size={40} /> }
            ].map((item, idx) => (
              <div key={idx} className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all border border-gray-100">
                <div className="text-orange-500 mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="rooms" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Choose Your Perfect Room</h2>
            <p className="text-lg text-gray-600">Flexible accommodation options designed to fit your budget and lifestyle preferences.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {rooms.map((room, idx) => (
              <div key={idx} className={`bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer transition-all transform hover:scale-105 ${activeRoom === idx ? 'ring-4 ring-orange-500' : ''}`} onClick={() => setActiveRoom(idx)}>
                <div className="h-48 bg-[#fffaf3]  flex items-center justify-center">
                  <div className="text-black text-center">
                    <div className="text-5xl font-bold mb-2">{room.price}</div>
                    <div className="text-lg">per month</div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{room.type}</h3>
                  <ul className="space-y-3">
                    {room.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-gray-700">
                        <Check className="text-orange-500 mr-3 flex-shrink-0" size={20} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="w-full mt-6 bg-orange-500 text-white py-3 rounded-full font-semibold hover:bg-orange-600 transition-colors">
                    Select Room
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="amenities" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">World-Class Amenities</h2>
            <p className="text-lg text-gray-600">Everything you need for a comfortable and productive lifestyle under one roof.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {amenities.map((amenity, idx) => (
              <div key={idx} className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all text-center border border-gray-100">
                <div className="text-orange-500 mb-4 flex justify-center">{React.cloneElement(amenity.icon, { size: 48 })}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{amenity.title}</h3>
                <p className="text-gray-600 text-sm">{amenity.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-orange-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Nutritious & Hygienic Food</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                We understand the importance of good food for health and productivity. Our in-house kitchen prepares fresh, nutritious meals daily with the highest hygiene standards.
              </p>
              <ul className="space-y-4">
                {["South & North Indian menu variety", "FSSAI certified kitchen", "Vegetarian & non-vegetarian options", "Special diet accommodations", "Quality ingredients from trusted suppliers"].map((item, idx) => (
                  <li key={idx} className="flex items-center text-gray-700">
                    <Check className="text-orange-500 mr-3 flex-shrink-0" size={24} />
                    <span className="text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative w-full h-48">
                <Image
                  src="/Images/m-2.png"
                  alt="Food"
                  fill
                  className="rounded-2xl shadow-lg object-cover"
                />
              </div>
              <div className="relative w-full h-48 mt-8">
                <Image
                  src="/Images/m-4.png"
                  alt="Food"
                  fill
                  className="rounded-2xl shadow-lg object-cover"
                />
              </div>

              <div className="relative w-full h-48">
                <Image
                  src="/Images/m-6.png"
                  alt="Food"
                  fill
                  className="rounded-2xl shadow-lg object-cover"
                />
              </div>

              <div className="relative w-full h-48 mt-8">
                <Image
                  src="/Images/m-7.png"
                  alt="Food"
                  fill
                  className="rounded-2xl shadow-lg object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="location" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Prime Chennai Location</h2>
            <p className="text-lg text-gray-600">Strategically located with excellent connectivity to major IT hubs, colleges, and city landmarks.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Train className="text-orange-500 mr-3" size={32} />
                Public Transport
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li>• 5 min walk to Metro Station</li>
                <li>• Bus stop right outside the building</li>
                <li>• Easy access to major highways</li>
                <li>• 20 min to Chennai Airport</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <MapPin className="text-orange-500 mr-3" size={32} />
                Nearby Landmarks
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li>• 10 min to Nexus Mall</li>
                <li>• 10 min to vadapalani Murgan Temple</li>
                <li>• Walking distance park & restaurants</li>
                <li>• Close to hospitals & pharmacies</li>
              </ul>
            </div>
          </div>
          <div>
            <section
              ref={sectionRef}
              className="relative overflow-hidden py-28 bg-white"
            >
              <canvas
                ref={canvasRef}
                className="absolute inset-0 z-0 pointer-events-none"
              />

              <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">

                <div ref={contentRef}>
                  <p className="text-sm uppercase tracking-wide text-orange-500 mb-3">
                    Our Location
                  </p>

                  <h2 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
                    Smart Navigation <br /> Across PG
                  </h2>

                  <p className="text-gray-600 text-lg leading-relaxed max-w-xl">
                    Stay closer to where you study or work. Our PG properties are located in
                    prime areas with excellent transport connectivity, making daily commuting
                    simple and convenient.
                  </p>


                  <button className="mt-8 px-8 py-3 rounded-full bg-orange-500 text-white font-semibold hover:bg-orange-600 transition">
                    Get Directions
                  </button>
                </div>
                <div ref={mapWrapRef} className="relative">
                  <div className="absolute -right-20 -top-20 w-[420px] h-[420px] bg-orange-200 rounded-full blur-3xl opacity-50" />
                  <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border">
                    <iframe
                      title="office-location"
                      src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3886.838116136096!2d80.2126997!3d13.045974299999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTPCsDAyJzQ1LjUiTiA4MMKwMTInNDUuNyJF!5e0!3m2!1sen!2sin!4v1721456582670!5m2!1sen!2sin"
                      className="w-full h-[380px] border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                  <div className="absolute -left-14 top-16 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 z-20">
                    <MapPin className="text-orange-500" />
                    <div>
                      <p className="text-sm font-semibold text-gray-800">Chennai</p>
                      <p className="text-xs text-gray-500">vadapalani</p>
                    </div>
                  </div>
                </div>

              </div>
            </section>
          </div>
        </div>
      </section>

      <section id="pricing" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Transparent Pricing</h2>
            <p className="text-lg text-gray-600">No hidden charges. What you see is what you pay. All-inclusive pricing with flexible payment options.</p>
          </div>
          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8">
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="text-center p-6 border-2 border-gray-200 rounded-xl">
                <div className="text-3xl font-bold text-orange-500 mb-2">₹6,000</div>
                <div className="text-gray-600">Triple Sharing</div>
              </div>
              <div className="text-center p-6 border-4 border-orange-500 rounded-xl bg-orange-50">
                <div className="text-3xl font-bold text-orange-500 mb-2">₹8,000</div>
                <div className="text-gray-600 font-semibold">Double Sharing</div>
                <div className="text-xs text-orange-600 mt-1">MOST POPULAR</div>
              </div>
              <div className="text-center p-6 border-2 border-gray-200 rounded-xl">
                <div className="text-3xl font-bold text-orange-500 mb-2">₹10,000</div>
                <div className="text-gray-600">Single Occupancy</div>
              </div>
            </div>
            <div className="border-t pt-6">
              <h4 className="font-bold text-gray-900 mb-4 text-lg">What's Included:</h4>
              <div className="grid md:grid-cols-2 gap-4">
                {["Fully furnished room", " Meals + snacks daily", "High-speed WiFi", "Housekeeping & laundry", "24/7 electricity & water", "Security & maintenance"].map((item, idx) => (
                  <div key={idx} className="flex items-center text-gray-700">
                    <Check className="text-green-500 mr-2 flex-shrink-0" size={20} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Experience Our Space</h2>
            <p className="text-lg text-gray-600">Take a virtual tour of our premium facilities and living spaces.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-4">
            {[
              "/Images/b-4.png",
              "/Images/r-1.png",
              "/Images/p-4.png",
              "/Images/p-5.png",
              "/Images/v-1.png",
              "/Images/v-2.png",
              "/Images/r-3.png",
              "/Images/r-5.png",
            ].map((img, idx) => (
              <div
                key={idx}
                className={`relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer 
      ${idx % 4 === 0 ? "md:col-span-2 md:row-span-2 h-96" : "h-48"}`}
              >
                <Image
                  src={img}
                  alt={`Gallery ${idx + 1}`}
                  fill
                  className="object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
            ))}
          </div>

        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-6">Safety & Guidelines</h2>
            <p className="text-lg text-gray-300">Your security is our priority. We maintain strict safety protocols and community guidelines.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700">
              <Shield className="text-orange-500 mb-4" size={48} />
              <h3 className="text-xl font-bold mb-4">Security Measures</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• 24/7 CCTV surveillance</li>
                <li>• Biometric entry system</li>
                <li>• Security guards on duty</li>
                <li>• Emergency response team</li>
              </ul>
            </div>
            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700">
              <Clock className="text-orange-500 mb-4" size={48} />
              <h3 className="text-xl font-bold mb-4">House Rules</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• No smoking/alcohol</li>
                <li>• Visitor timings: 8 AM - 8 PM</li>
                <li>• Maintain cleanliness</li>
                <li>• Respect quiet hours</li>
              </ul>
            </div>
            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700">
              <Users className="text-orange-500 mb-4" size={48} />
              <h3 className="text-xl font-bold mb-4">Community Living</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• Men-only accommodation</li>
                <li>• Professional environment</li>
                <li>• Cooperative living</li>
                <li>• Regular maintenance checks</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">What Our Residents Say</h2>
            <p className="text-lg text-gray-600">Don't just take our word for it—hear from those who call ChennaiStay home.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="bg-gradient-to-br from-orange-50 to-white p-8 rounded-2xl shadow-lg border border-orange-100">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="text-orange-500 fill-current" size={20} />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed italic">"{testimonial.text}"</p>
                <div>
                  <div className="font-bold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
            <p className="text-lg text-gray-600">Got questions? We've got answers to help you make an informed decision.</p>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
                <button
                  className="w-full p-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                  onClick={() => setActiveFAQ(activeFAQ === idx ? null : idx)}
                >
                  <span className="font-semibold text-gray-900 text-lg">{faq.q}</span>
                  <ChevronDown className={`text-orange-500 transition-transform ${activeFAQ === idx ? 'rotate-180' : ''}`} size={24} />
                </button>
                {activeFAQ === idx && (
                  <div className="px-6 pb-6 text-gray-700 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative">
        {sections.map((sec, index) => (
          <section
            key={index}
            className={`sticky top-0 min-h-[65vh] flex items-center ${sec.bg}`}
          >
            <div className="max-w-5xl mx-auto px-6 py-8">
              <div className="grid md:grid-cols-2 gap-10 items-center">

                <div className={index % 2 ? "md:order-2" : ""}>
                  <h2 className="text-5xl font-semibold text-gray-900 mb-4 leading-tight">
                    {sec.title}
                  </h2>
                  <p className="text-gray-600 text-lg max-w-md leading-relaxed">
                    {sec.desc}
                  </p>
                </div>

                <div
                  className={`relative h-72 rounded-3xl overflow-hidden shadow-xl bg-[#3b245e]
      ${index % 2 ? "md:order-1" : ""}`}
                >
                  <Image
                    src={sec.img}
                    alt={sec.title}
                    fill
                    className="object-cover"
                  />
                </div>

              </div>
            </div>

          </section>
        ))}
      </section>





      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Home className="text-orange-500" size={28} />
                <span className="text-2xl font-bold text-white">Brindhavanam<span className="text-orange-500">PG</span></span>
              </div>
              <p className="text-sm leading-relaxed">Premium PG & Hostel accommodation for working professionals and students in Chennai.</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#home" className="hover:text-orange-500 transition-colors">Home</a></li>
                <li><a href="#rooms" className="hover:text-orange-500 transition-colors">Room Types</a></li>
                <li><a href="#amenities" className="hover:text-orange-500 transition-colors">Amenities</a></li>
                <li><a href="#pricing" className="hover:text-orange-500 transition-colors">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm">
                <li>9840234475</li>
                <li>No 9, Saidapet Road Cross Bajanai Koil Street, Vadapalani, Chennai - 600026 (Near Lakshman Sruthi Signal)</li>
                <li>Chennai, Tamil Nadu</li>
                <li>Open 24/7</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm">
                <li>9840234475</li>
                <li>4/25, 3rd Main Rd, Rayala Nagar, Ramapuram</li>
                <li>Chennai, Tamil Nadu</li>
                <li>Open 24/7</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2025 Brindhavanam. All rights reserved. | Privacy Policy | Terms & Conditions</p>
          </div>
        </div>
      </footer>
    </div>
  );
}