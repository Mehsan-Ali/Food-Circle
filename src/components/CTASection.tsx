import React from "react"

const CTASection = () => {
    return (
        <section className="bg-lime-400 rounded-2xl p-12 mt-12 shadow-md text-center relative overflow-hidden">
            {/* Decorative background shapes */}
            <div className="absolute top-0 left-0 w-40 h-40 bg-white opacity-10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-56 h-56 bg-white opacity-10 rounded-full translate-x-1/3 translate-y-1/3"></div>

            {/* Content */}
            <div className="relative z-10 max-w-3xl mx-auto">
                <h2 className="text-4xl lg:text-5xl font-bold text-black leading-tight mb-6">
                    Ready to take your food business to the next level?
                </h2>
                <p className="text-black/80 text-lg mb-8 leading-relaxed">
                    Whether it’s food safety compliance, staff training, or building systems for sustainable growth,
                    FoodCircle is here to guide you every step of the way.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button className="bg-black text-white font-semibold px-8 py-4 rounded-xl shadow hover:bg-gray-800 transition-colors">
                        GET STARTED TODAY
                    </button>
                    <button className="bg-white text-black font-semibold px-8 py-4 rounded-xl shadow hover:bg-gray-100 transition-colors">
                        BOOK A CONSULTATION
                    </button>
                </div>
            </div>
        </section>
    )
}

export default CTASection
