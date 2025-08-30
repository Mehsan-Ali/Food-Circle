import React from 'react'

const Header = () => {
    return (
        <header className="bg-white rounded-2xl px-8 py-[21px] mb-6 shadow-sm" >
            <div className="flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-black rounded-sm flex items-center justify-center">
                        <div className="w-4 h-4 bg-white rounded-sm transform rotate-45"></div>
                    </div>
                    <span className="text-xl font-semibold text-black">Food Circle</span>
                </div>

                {/* Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    <a href="#" className="text-gray-600 hover:text-black font-medium">
                        HOME
                    </a>
                    <a href="#" className="text-gray-600 hover:text-black font-medium">
                        ABOUT 
                    </a>
                    <a href="#" className="text-gray-600 hover:text-black font-medium">
                        CONTACT
                    </a>
                    <div className="flex items-center gap-2">
                        <a href="#" className="text-gray-600 hover:text-black font-medium">
                            PAGES
                        </a>
                        <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                </nav>

                {/* Contact Button */}
                <button className="bg-lime-400 hover:bg-lime-500 text-black font-semibold px-6 py-2 rounded-lg">
                    CONTACT
                </button>
            </div>
        </header >
    )
}

export default Header
