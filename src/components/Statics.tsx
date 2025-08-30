import React from 'react'

const Statics = () => {
    return (
        <div>
            <section className="bg-[#f7f5f1] rounded-2xl p-12 mt-6 shadow-sm">
                {/* Header */}
                <div className="text-center mb-16">
                    <p className="text-gray-500 text-sm font-medium tracking-wider uppercase mb-4">FOODCIRCLE NZ</p>
                    <h2 className="text-4xl lg:text-5xl font-bold text-black leading-tight max-w-4xl mx-auto">
                        Trusted by food businesses across New Zealand to stay compliant, safe, and ready to grow.
                    </h2>
                </div>

                {/* Statistics Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                    {/* Stat 1 */}
                    <div className="text-center bg-white p-10 rounded-3xl">
                        <p className="text-gray-500 text-xs font-medium tracking-wider uppercase mb-4">
                            CLIENT
                            <br />
                            SATISFACTION
                        </p>
                        <div className="text-6xl font-bold text-black">98%</div>
                    </div>

                    {/* Stat 2 */}
                    <div className="text-center bg-white p-10 rounded-3xl">

                        <p className="text-gray-500 text-xs font-medium tracking-wider uppercase mb-4">
                            YEARS OF
                            <br />
                            EXPERIENCE
                        </p>
                        <div className="text-6xl font-bold text-black">10+</div>
                    </div>

                    {/* Stat 3 */}
                    <div className="text-center bg-white p-10 rounded-3xl">

                        <p className="text-gray-500 text-xs font-medium tracking-wider uppercase mb-4">
                            BUSINESSES
                            <br />
                            SUPPORTED
                        </p>
                        <div className="text-6xl font-bold text-black">500+</div>
                    </div>

                    {/* Stat 4 */}
                    <div className="text-center bg-white p-10 rounded-3xl">

                        <p className="text-gray-500 text-xs font-medium tracking-wider uppercase mb-4">
                            FOOD SAFETY
                            <br />
                            CHECKS COMPLETED
                        </p>
                        <div className="text-6xl font-bold text-black">20k+</div>
                    </div>
                </div>

                {/* Client Logos */}
                <div className="flex w-full items-center justify-center gap-12 opacity-40">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6">
                            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full text-gray-400">
                                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                            </svg>
                        </div>
                        <span className="text-gray-400 font-medium">FreshFoods</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6">
                            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full text-gray-400">
                                <circle cx="12" cy="12" r="10" />
                                <path d="M8 12h8M12 8v8M12 18v8" />
                            </svg>
                        </div>
                        <span className="text-gray-400 font-medium">KitchenPro</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6">
                            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full text-gray-400">
                                <polygon points="12,2 22,20 2,20" />
                            </svg>
                        </div>
                        <span className="text-gray-400 font-medium">SafeServe</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6">
                            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full text-gray-400">
                                <path d="M3 12h18M3 6h18M3 18h18" />
                            </svg>
                        </div>
                        <span className="text-gray-400 font-medium">FoodChain</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6">
                            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full text-gray-400">
                                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                            </svg>
                        </div>
                        <span className="text-gray-400 font-medium">PureHarvest</span>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Statics
