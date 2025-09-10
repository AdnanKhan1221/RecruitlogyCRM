import React from "react";

const Home = () => {
  const services = [
    {
      title: "JOB SEARCH",
      description:
        "when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries",
      icon: "/images/job.png",
    },
    {
      title: "CANDIDATE SCREENING",
      description:
        "when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries",
      icon: "/images/can.png",
    },
    {
      title: "TALENT ACQUISITION",
      description:
        "when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries",
      icon: "/images/talent.png",
    },
  ];

  return (
    <>
     

      {/* Hero Section */}
      <section className="w-full bg-gray-50 min-h-screen flex items-center pt-28">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-12">
          {/* Left Content */}
          <div className="w-full md:w-1/2 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-extrabold text-black leading-snug">
              Find the Right <br /> Talent, Faster
            </h1>
            <p className="mt-4 text-lg text-gray-700">
              We connect business with the best talent. <br />
              Let us help you find your next hire.
            </p>
            <div className="mt-6 flex justify-center md:justify-start">
              <a
                href="/getstart"
                className="px-6 py-3 rounded-md bg-[#FFB800] text-white font-bold shadow-md hover:bg-[#e0a600] transition"
              >
                Get Started
              </a>
            </div>
          </div>

          {/* Right Illustration */}
          <div className="w-full md:w-1/2 flex justify-center">
            <img
              src="/images/b1.png"
              alt="Business Talent Illustration"
              className="w-[1000px] h-[600px] object-contain"
            />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="w-full bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-black mb-12">
            Our Services
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-[#1E90FF] text-white p-8 rounded-lg shadow-md hover:shadow-xl transition flex flex-col items-center text-center"
              >
                <img
                  src={service.icon}
                  alt={service.title}
                  className="w-24 h-24 object-contain mb-6"
                />
                <h3 className="text-lg font-bold mb-4">{service.title}</h3>
                <p className="text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Careers Section */}
      <section className="relative w-full h-[500px] bg-gray-900">
        <img
          src="/images/explore.png"
          alt="Hero Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30 flex flex-col justify-center px-8 md:px-16">
          <div className="max-w-xl">
            <h2 className="text-blue-600 text-lg font-semibold tracking-wide">
              EXPLORE CAREERS WITH RECRUITOLOGY
            </h2>
            <p className="text-white mt-2 text-sm">
              It is a long established fact that a reader will be distracted by
              the readable content
            </p>
            <div className="mt-6 flex justify-center md:justify-start">
              <a
                href="/explore"
                className="px-6 py-3 rounded-md bg-[#FFB800] text-white font-bold shadow-md hover:bg-[#e0a600] transition"
              >
                Explore Opportunities
              </a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full bg-black/70 py-3">
          <h1 className="text-white text-center text-lg md:text-xl font-bold">
            Recruitment for long term stability
          </h1>
        </div>
      </section>

     
    </>
  );
};

export default Home;
