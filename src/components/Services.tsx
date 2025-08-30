import React from 'react'

const Services = () => {
    return (
        <div>
            {/* Services Section */}
            <section className="bg-white rounded-2xl p-12 mt-6 shadow-sm">
                {/* Services Header */}
                <div className="flex items-start justify-between mb-8">
                    <div className="max-w-2xl">
                        <p className="text-gray-500 text-sm font-medium tracking-wider uppercase mb-4">OUR SERVICES</p>
                        <h2 className="text-4xl lg:text-5xl font-bold text-black leading-tight mb-6">
                            End-to-end food safety solutions tailored for your business
                        </h2>
                        <p className="text-gray-600 text-lg leading-relaxed">
                            We partner with food businesses across New Zealand to provide compliance support, 
                            training, and technology-driven solutions that help you stay safe and scale with confidence.
                        </p>
                    </div>
                    <button className="bg-lime-400 hover:bg-lime-500 text-black font-semibold px-6 py-3 rounded-lg ml-8 flex-shrink-0">
                        GET STARTED
                    </button>
                </div>

                {/* Services Grid */}
                <div className="grid lg:grid-cols-2 gap-8">
                    {/* Food Safety Audits */}
                    <div className="space-y-6 bg-[#f7f5f1] p-4 rounded-2xl">
                        <div className="rounded-2xl overflow-hidden bg-gray-100">
                            <img
                                src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
                                alt="Food safety audit inspection"
                                width={500}
                                height={300}
                                className="w-full h-64 object-cover"
                            />
                        </div>
                        <div className="space-y-4">
                            <p className="text-gray-800 text-2xl font-medium tracking-wider uppercase">FOOD SAFETY AUDITS</p>
                            <p className="text-gray-600 leading-relaxed">
                                Independent audits to ensure compliance with NZ food safety regulations, protecting 
                                your customers and your reputation.
                            </p>
                            <button className="text-black bg-white py-2 px-4 rounded-lg font-thin hover:text-gray-700 transition-colors">
                                LEARN MORE
                            </button>
                        </div>
                    </div>

                    {/* Training & Compliance */}
                    <div className="space-y-6 bg-[#f7f5f1] p-4 rounded-2xl">
                        <div className="rounded-2xl overflow-hidden bg-gray-100">
                            <img
                                src="https://images.unsplash.com/photo-1521791136064-7986c2920216"
                                alt="Food safety training session"
                                width={500}
                                height={300}
                                className="w-full h-64 object-cover"
                            />
                        </div>
                        <div className="space-y-4">
                            <p className="text-gray-800 text-2xl font-medium tracking-wider uppercase">TRAINING & COMPLIANCE</p>
                            <p className="text-gray-600 leading-relaxed">
                                Hands-on training programs and ongoing compliance support to keep your team 
                                confident and inspection-ready.
                            </p>
                            <button className="text-black bg-white py-2 px-4 rounded-lg font-thin hover:text-gray-700 transition-colors">
                                LEARN MORE
                            </button>
                        </div>
                    </div>

                    {/* Business Consultancy */}
                    <div className="space-y-6 bg-[#f7f5f1] p-4 rounded-2xl">
                        <div className="rounded-2xl overflow-hidden bg-gray-100">
                            <img
                                src="https://foodtank.com/wp-content/uploads/2017/01/Food-Tank-Restaurant-Innovators.jpg"
                                alt="Food business consultancy"
                                width={500}
                                height={300}
                                className="w-full h-64 object-cover"
                            />
                        </div>
                        <div className="space-y-4">
                            <p className="text-gray-800 text-2xl font-medium tracking-wider uppercase">BUSINESS CONSULTANCY</p>
                            <p className="text-gray-600 leading-relaxed">
                                Tailored consulting to streamline operations, improve efficiency, 
                                and position your food business for long-term success.
                            </p>
                            <button className="text-black bg-white py-2 px-4 rounded-lg font-thin hover:text-gray-700 transition-colors">
                                LEARN MORE
                            </button>
                        </div>
                    </div>

                    {/* Technology Solutions */}
                    <div className="space-y-6 bg-[#f7f5f1] p-4 rounded-2xl">
                        <div className="rounded-2xl overflow-hidden bg-gray-100">
                            <img
                                src="https://images.unsplash.com/photo-1518770660439-4636190af475"
                                alt="Technology solutions for food safety"
                                width={500}
                                height={300}
                                className="w-full h-64 object-cover"
                            />
                        </div>
                        <div className="space-y-4">
                            <p className="text-gray-800 text-2xl font-medium tracking-wider uppercase">TECHNOLOGY SOLUTIONS</p>
                            <p className="text-gray-600 leading-relaxed">
                                Digital tools and innovative systems to monitor food safety, track compliance, 
                                and manage reporting with ease.
                            </p>
                            <button className="text-black bg-white py-2 px-4 rounded-lg font-thin hover:text-gray-700 transition-colors">
                                LEARN MORE
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Services
