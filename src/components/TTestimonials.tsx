import React, { useState } from 'react'

const TTestimonials = () => {
    const [currentTestimonial, setCurrentTestimonial] = useState(0)

    const testimonials = [
        {
            quote:
                "FoodCircle helped us streamline our food safety processes. Their audit support and practical advice meant we passed compliance checks with confidence. It’s been a game-changer for our restaurant operations.",
            name: "Emma Thompson",
            title: "Owner, Harvest Kitchen",
            image: "https://randomuser.me/api/portraits/women/44.jpg",
        },
        {
            quote:
                "The training sessions were clear, hands-on, and tailored to our needs. Our staff now feels empowered to maintain food safety standards every day, and that peace of mind is priceless.",
            name: "James Wilson",
            title: "Manager, FreshMart Supermarkets",
            image: "https://randomuser.me/api/portraits/men/46.jpg",
        },
        {
            quote:
                "What impressed us most was their attention to detail and ongoing support. FoodCircle doesn’t just provide a checklist—they work alongside you to build systems that actually work in real life.",
            name: "Sophia Patel",
            title: "Director, Pure Organics",
            image: "https://randomuser.me/api/portraits/women/68.jpg",
        },
        {
            quote:
                "Their expertise and practical approach saved us valuable time and resources. We can now scale our production with confidence, knowing compliance is handled properly from start to finish.",
            name: "David Chen",
            title: "Head of Operations, Pacific Foods Ltd.",
            image: "https://randomuser.me/api/portraits/men/33.jpg",
        },
    ]

    const nextTestimonial = () => {
        setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }

    const prevTestimonial = () => {
        setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    }

    return (
        <div>
            {/* Testimonials Section */}
            <section className="bg-white rounded-2xl p-12 mt-6 shadow-sm">
                {/* Testimonials Header */}
                <div className="mb-12">
                    <p className="text-gray-500 text-sm font-medium tracking-wider uppercase mb-4">TESTIMONIALS</p>
                    <h2 className="text-4xl lg:text-5xl font-bold text-black leading-tight mb-6">
                        Trusted by food businesses across New Zealand
                    </h2>
                    <p className="text-gray-600 text-lg leading-relaxed">
                        Here’s what our clients say about working with FoodCircle.
                    </p>
                </div>

                {/* Testimonials Slider */}
                <div className="relative overflow-hidden">
                    <div
                        className="flex transition-transform duration-500 ease-in-out"
                        style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}
                    >
                        {testimonials.map((testimonial, index) => (
                            <div key={index} className="w-full flex-shrink-0">
                                <div className="grid lg:grid-cols-3 gap-8">
                                    {[0, 1, 2].map((offset) => {
                                        const testimonialIndex = (currentTestimonial + offset) % testimonials.length
                                        const testimonialData = testimonials[testimonialIndex]
                                        return (
                                            <div key={offset} className="bg-gray-50 rounded-2xl p-8 space-y-6">
                                                <blockquote className="text-black leading-relaxed text-lg">
                                                    "{testimonialData.quote}"
                                                </blockquote>
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200">
                                                        <img
                                                            src={testimonialData.image || "/placeholder.svg"}
                                                            alt={testimonialData.name}
                                                            width={48}
                                                            height={48}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    </div>
                                                    <div>
                                                        <div className="font-semibold text-black">{testimonialData.name}</div>
                                                        <div className="text-gray-600 text-sm">{testimonialData.title}</div>
                                                    </div>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Navigation Arrows */}
                <div className="flex gap-4 mt-8 justify-center">
                    <button
                        onClick={prevTestimonial}
                        className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                    >
                        <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <button
                        onClick={nextTestimonial}
                        className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                    >
                        <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </section>
        </div>
    )
}

export default TTestimonials
