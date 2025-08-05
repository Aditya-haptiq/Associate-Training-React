import React from 'react';
import { Users, Award, Shield, Truck } from 'lucide-react';

const About = () => {
  const stats = [
    { label: 'Happy Customers', value: '10,000+', icon: <Users className="w-8 h-8 text-primary-600" /> },
    { label: 'Products Sold', value: '50,000+', icon: <Award className="w-8 h-8 text-primary-600" /> },
    { label: 'Years of Experience', value: '5+', icon: <Shield className="w-8 h-8 text-primary-600" /> },
    { label: 'Orders Delivered', value: '25,000+', icon: <Truck className="w-8 h-8 text-primary-600" /> },
  ];

  const team = [
    {
      name: 'Aditya Kulkarni',
      role: 'Founder & CEO',
      image: '',
      description: 'Passionate about bringing quality fashion to everyone.'
    },
    {
      name: 'Aditya Kulkarni',
      role: 'Head of Design',
      image: '',
      description: 'Creative visionary with 10+ years in fashion design.'
    },
    {
      name: 'Aditya Kulkarni',
      role: 'Operations Manager',
      image: '',
      description: 'Ensures every order reaches you perfectly and on time.'
    },
  ];

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Hero Section */}
      <section className="bg-primary-600 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-extrabold mb-6 tracking-tight">About Clothify</h1>
          <p className="text-xl text-blue-100 leading-relaxed max-w-2xl mx-auto">
            We're passionate about bringing you the latest in fashion trends while maintaining 
            the highest quality standards.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-10">
          {stats.map((stat, index) => (
            <div key={index} className="text-center hover:scale-105 transition-transform duration-300">
              <div className="flex justify-center mb-4">
                <div className="bg-primary-100 p-4 rounded-full">
                  {stat.icon}
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-800">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Story</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Founded in 2020, Clothify began as a small startup with a big dream: to revolutionize 
              how people shop for fashion online.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <img
              src="https://images.pexels.com/photos/1884584/pexels-photo-1884584.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Our story"
              className="rounded-lg shadow-xl"
            />
            <div className="space-y-8">
              {[
                {
                  title: "Quality First",
                  text: "We work directly with trusted manufacturers to ensure every piece meets our strict quality standards."
                },
                {
                  title: "Customer-Centric",
                  text: "Our customers are at the heart of everything we do, from curated selections to support."
                },
                {
                  title: "Sustainable Fashion",
                  text: "We partner with ethical suppliers who value sustainability and responsible production."
                }
              ].map((item, i) => (
                <div key={i}>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-3">Meet Our Team</h2>
            <p className="text-gray-600">The passionate people behind Clothify</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {team.map((member, index) => (
              <div key={index} className="text-center bg-gray-50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-28 h-28 mx-auto rounded-full object-cover mb-4 shadow"
                />
                <h3 className="text-lg font-semibold text-gray-800">{member.name}</h3>
                <p className="text-primary-600 font-medium mb-2">{member.role}</p>
                <p className="text-sm text-gray-600">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-3">Our Values</h2>
            <p className="text-gray-600">Principles that guide everything we do</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: "Authenticity", text: "Genuine, transparent, and honest – no hidden fees or false promises." },
              { title: "Innovation", text: "We evolve with technology to improve your shopping journey." },
              { title: "Community", text: "We foster a space where fashion lovers inspire each other." },
              { title: "Excellence", text: "From quality control to customer care, we aim for perfection." },
            ].map((val, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{val.title}</h3>
                <p className="text-gray-600">{val.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
