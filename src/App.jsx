
import { useState } from "react"
import { shoesdat, } from "./shoesdata"
export function App() {
    return (
        <div>
            <nav class="bg-white shadow-md fixed w-full z-10 top-0 left-0 ">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="flex justify-between h-16 items-center">
                        <div class="flex items-center space-x-3">
                            <span class="text-3xl font-bold text-gray-800">ShoeFlex</span>
                        </div>
                        <div class="hidden md:flex space-x-8">
                            <a href="#" class="text-gray-600 hover:text-indigo-600 transition duration-300 ease-in-out relative group">
                                Home
                                <span class="absolute left-0 bottom-0 w-0 h-0.5 bg-indigo-600 transition-all duration-300 group-hover:w-full"></span>
                            </a>
                            <a href="#" class="text-gray-600 hover:text-indigo-600 transition duration-300 ease-in-out relative group">
                                Shop
                                <span class="absolute left-0 bottom-0 w-0 h-0.5 bg-indigo-600 transition-all duration-300 group-hover:w-full"></span>
                            </a>
                            <a href="#" class="text-gray-600 hover:text-indigo-600 transition duration-300 ease-in-out relative group">
                                Collections
                                <span class="absolute left-0 bottom-0 w-0 h-0.5 bg-indigo-600 transition-all duration-300 group-hover:w-full"></span>
                            </a>
                            <a href="#" class="text-gray-600 hover:text-indigo-600 transition duration-300 ease-in-out relative group">
                                About
                                <span class="absolute left-0 bottom-0 w-0 h-0.5 bg-indigo-600 transition-all duration-300 group-hover:w-full"></span>
                            </a>
                            <a href="#" class="text-gray-600 hover:text-indigo-600 transition duration-300 ease-in-out relative group">
                                Contact
                                <span class="absolute left-0 bottom-0 w-0 h-0.5 bg-indigo-600 transition-all duration-300 group-hover:w-full"></span>
                            </a>
                        </div>


                        <div class="md:hidden">
                            <button id="menu-btn" class="text-gray-800 focus:outline-none">
                                <svg class="w-6 h-6" fill="none" stroke="currentColor"
                                    viewBox="0 0 24 24">
                                    <path d="M4 6h16M4 12h16M4 18h16"></path>
                                </svg>
                            </button>
                        </div>
                        <div className="icon">
                            <h1 className='flex border rounded p-1 px-2 m-1 text-center font-bold    hover:text-indigo-600 transition duration-300 ease-in-out relative group'>login</h1>
                        </div>
                    </div>
                </div>

            </nav>
            <HERO />

        </div>

    )
}


export function HERO() {
    return (
        <div>  <div className="flex relative ">

            <img src="hero-section.webp" alt="" />
        </div>
            <Heading />
        </div>)


}
export function Heading() {
    return (
        <div>  <div className="text-center font-bold text-amber-400 p-6 m-2 text-4xl border bottom-20   ">
            <h1>see your <span className="text-blue-900 "> products</span></h1>
        </div>


            <div className="crd flex flex-wrap gap-2">
                {
                    shoesdat.map((my) => {
                        return (
                            <Shoes
                                {...my}
                            />
                        )
                    })
                }
            </div>
            <Secondsection />
        </div>
    )
}


// products images for forst section top 1 maping in shoesdata.js all data 


export function Shoes({ productimage, title, description }) {
    const [change, setchange] = useState("b-8.webp")
    return (

        <div>
            <div className=" flex  items-center   ">
                <div class=" bg-white shadow-lg rounded-lg  border border-gray-200  ">
                    <img class="w-full h-64 object-cover transition-transform duration-300 ease-in-out hover:scale-110 " src={productimage} alt="Shoe Image" />

                    <div class="p-4">
                        <h2 class="text-xl font-semibold text-gray-800">{title}</h2>

                        <p class="text-gray-600 ">
                            {description}
                        </p>

                        <div class="mt-4 flex justify-between items-center">
                            <span class="text-lg font-bold text-blue-600">$129.99</span>
                            <button class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
                                Buy Now
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )

}

// second section with navigate next page?

import React from 'react'

export function Secondsection() {
    return (
        <div>
            <div className="">
                <h1 className="text-4xl font-bold p-4 mt-10 mb-2.5 text-center ">Explore <span className="text-green-700"> Our </span><span className="text-cyan-500"> Collections</span></h1>
            </div>
            <div className=" flex  items-center gap-3 justify-center p-3 m-3  ">
                <div class=" bg-white shadow-lg rounded-lg  border border-gray-200  ">
                    <img class="w-full h-100 object-cover transition-transform duration-300 ease-in-out hover:scale-105 " src="women.webp  " alt="Shoe Image" />
                    <div className="text-center font-bold p-0.5 m-1"><h1>women</h1>
                        <p>view all</p>
                    </div>
                </div>
                <div class=" bg-white shadow-lg rounded-lg  border border-gray-200  ">
                    <img class="w-full h-100 object-cover transition-transform duration-300 ease-in-out hover:scale-105" src="bags.webp" alt="Shoe Image" />
                    <div className="text-center font-bold p-0.5 m-1"><h1>bags</h1>
                        <p>view all</p>
                    </div>
                </div><div class=" bg-white shadow-lg rounded-lg  border border-gray-200  ">
                    <img class="w-full h-100 object-cover transition-transform duration-300 ease-in-out hover:scale-105" src="b-7.webp" alt="Shoe Image" />
                    <div className="text-center font-bold p-0.5 m-1"><h1>sendels</h1>
                        <p>view all</p>
                    </div>
                </div><div class=" bg-white shadow-lg rounded-lg  border border-gray-200  ">
                    <img class="w-full h-100 object- transition-transform duration-300 ease-in-out hover:scale-105" src="b-6.webp" alt="Shoe Image" />
                    <div className="text-center font-bold p-0.5 m-1"><h1>women</h1>
                        <p>view all</p>
                    </div>
                </div>
            </div>
            <Footer />
        </div>


    )
}


// last section for footer with links


export function Footer() {
    return (
        <div>

            <footer class="bg-gradient-to-r from-pink-500 via-black-500 to-blue-500 text-white pt-10 pb-6 px-4 md:px-20">
                <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h2 class="text-2xl font-bold mb-4">Metro Shoes</h2>
                        <p class="text-sm leading-6">
                            Step into style with Metro Shoes  where fashion meets comfort. Find the perfect pair for every step.
                        </p>
                    </div>

                    {/* links for navigation? */}
                    <div>
                        <h3 class="text-xl font-semibold mb-4">Company</h3>
                        <ul class="space-y-2">
                            <li><a href="#" class="hover:underline hover:translate-x-1 transition-all duration-300 inline-block">About Us</a></li>
                            <li><a href="#" class="hover:underline hover:translate-x-1 transition-all duration-300 inline-block">Careers</a></li>
                            <li><a href="#" class="hover:underline hover:translate-x-1 transition-all duration-300 inline-block">Stores</a></li>
                            <li><a href="#" class="hover:underline hover:translate-x-1 transition-all duration-300 inline-block">Blog</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 class="text-xl font-semibold mb-4">Support</h3>
                        <ul class="space-y-2">
                            <li><a href="#" class="hover:underline hover:translate-x-1 transition-all duration-300 inline-block">Contact Us</a></li>
                            <li><a href="#" class="hover:underline hover:translate-x-1 transition-all duration-300 inline-block">FAQs</a></li>
                            <li><a href="#" class="hover:underline hover:translate-x-1 transition-all duration-300 inline-block">Returns</a></li>
                            <li><a href="#" class="hover:underline hover:translate-x-1 transition-all duration-300 inline-block">Track Order</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 class="text-xl font-semibold mb-4">Follow Us</h3>
                        <div class="flex space-x-4">
                            <a href="#" class="hover:scale-110 transition-transform duration-300">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M22 2.07c-.8.35-1.66.58-2.56.69a4.49 4.49 0 0 0 1.97-2.47c-.88.52-1.84.89-2.87 1.1a4.48 4.48 0 0 0-7.63 4.09A12.7 12.7 0 0 1 3.15 1.64a4.48 4.48 0 0 0 1.39 5.98 4.47 4.47 0 0 1-2.03-.56v.06a4.49 4.49 0 0 0 3.6 4.4 4.5 4.5 0 0 1-2.02.08 4.49 4.49 0 0 0 4.2 3.12A9 9 0 0 1 2 19.53 12.69 12.69 0 0 0 8.29 21c7.55 0 11.68-6.26 11.68-11.68 0-.18 0-.35-.01-.53A8.35 8.35 0 0 0 22 2.07z" />
                                </svg>
                            </a>
                            <a href="#" class="hover:scale-110 transition-transform duration-300">
                            </a>
                        </div>
                        <div className="absolute">
                            <img className=" w-20 h-20 rounded-full object-cover mx-auto" src="umair.jpeg" alt="logo" />
                            <h1 className="text-center ">UMAIR KHAN</h1>
                        </div>
                    </div>
                </div>
                <div class="mt-10 border-t border-white/30 pt-4 text-center text-sm">
                    © 2025 Metro Shoes. All rights reserved.
                </div>
            </footer>


        </div>
    )
}







