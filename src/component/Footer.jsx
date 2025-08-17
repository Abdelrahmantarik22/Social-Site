import React from 'react'
import logo from '../assets/logo.jpg.png'

export default function Footer() {
  return (
 

<footer className="dark:bg-dark1 bg-light1  shadow-lg shadow-dark1 dark:shadow-light1  mt-4">
    <div className="px-3  mx-0  md:py-8">
        <div className="sm:flex sm:items-center sm:justify-between">
            <div className="flex items-center mb-4 sm:mb-0 space-x-3 rtl:space-x-reverse">
                <img src={logo} className="h-8 rounded-full" alt="Site Logo" />
                <span className="self-center text-2xl font-semibold whitespace-nowrap text-dark1 dark:text-light1">Social App</span>
            </div>
            <ul className="flex flex-wrap items-center mb-6 text-sm font-medium text-dark1 dark:text-light1 sm:mb-0 ">
                <li>
                    <p className="hover:underline me-4 md:me-6">About</p>
                </li>
                <li>
                    <p className="hover:underline me-4 md:me-6">Privacy Policy</p>
                </li>
                <li>
                    <p className="hover:underline me-4 md:me-6">Licensing</p>
                </li>
                <li>
                    <p className="hover:underline">Contact</p>
                </li>
            </ul>
        </div>
        <hr className="my-6 border-dark1 sm:mx-auto dark:border-light1 lg:my-8" />
        <span className="block text-sm text-dark1 dark:text-light1 sm:text-center ">© 2025 <p className="hover:underline">Social App</p>. All Rights Reserved.</span>
    </div>
</footer>


  )
}
