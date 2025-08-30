import React from 'react'

const Hero = () => {
    return (
        <main className="bg-white rounded-2xl px-12 pt-12 shadow-sm">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
                {/* Left Column */}
                <div className="space-y-6">
                    <div className="space-y-6">
                        <h1 className="text-5xl lg:text-6xl font-medium text-black leading-tight">
                            Smarter food safety.
                            <br />
                            Trusted by businesses.
                        </h1>
                        <p className="text-gray-600 text-lg leading-relaxed max-w-md">
                            We help food businesses across New Zealand meet compliance, protect customers, and
                            grow with confidence through practical food safety solutions.
                        </p>
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-4">
                        <button className="bg-lime-400 hover:bg-lime-500 text-black font-semibold px-8 py-3 rounded-lg">
                            GET STARTED
                        </button>
                        <button
                            className="border-2 border-gray-300 text-black font-semibold px-8 py-3 rounded-lg hover:bg-gray-50 bg-transparent"
                        >
                            LEARN MORE
                        </button>
                    </div>

                    {/* Profile Avatars */}
                    <div className="flex items-center gap-2">
                        <div className="flex -space-x-2">
                            <div className="w-10 h-10 rounded-full bg-gray-300 border-2 border-white overflow-hidden">
                                <img
                                    src="https://randomuser.me/api/portraits/women/44.jpg"
                                    alt="Client"
                                    width={40}
                                    height={40}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="w-10 h-10 rounded-full bg-gray-300 border-2 border-white overflow-hidden">
                                <img
                                    src="https://randomuser.me/api/portraits/men/32.jpg"
                                    alt="Client"
                                    width={40}
                                    height={40}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="w-10 h-10 rounded-full bg-gray-300 border-2 border-white overflow-hidden">
                                <img
                                    src="https://randomuser.me/api/portraits/women/65.jpg"
                                    alt="Client"
                                    width={40}
                                    height={40}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="w-10 h-10 rounded-full bg-gray-300 border-2 border-white overflow-hidden">
                                <img
                                    src="https://randomuser.me/api/portraits/men/11.jpg"
                                    alt="Client"
                                    width={40}
                                    height={40}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                        <div className="bg-black text-white text-sm font-semibold px-3 py-1 rounded-full ml-2">
                            200+ Clients
                        </div>
                    </div>
                </div>

                {/* Right Column - Hero Image */}
                <div className="relative">
                    <div className="rounded-t-2xl overflow-hidden bg-gray-200">
                        <img
                            src="https://images.unsplash.com/photo-1600891964092-4316c288032e"
                            alt="Food safety expert in a kitchen"
                            width={600}
                            height={400}
                            className="w-full h-[30rem] object-cover"
                        />
                    </div>
                </div>
            </div>
        </main>
    )
}

export default Hero
