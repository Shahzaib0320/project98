'use client'

import React from 'react'

export default function ContactPage() {
  return (
    <main className="bg-white text-gray-900 px-6 py-24">
      <div className="max-w-xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4">
          Let's Connect
        </h1>
        <p className="text-lg text-gray-600 text-center mb-10">
          We’d love to hear about your project. Fill out the form and we’ll reply within 24 hours.
        </p>

        <form className="space-y-6">
          {/* Name */}
          <div>
            <label htmlFor="name" className="block mb-1 font-medium text-sm">
              Full Name
            </label>
            <input
              type="text"
              id="name"
              required
              placeholder="John Doe"
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900"
            />
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block mb-1 font-medium text-sm">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              required
              placeholder="you@example.com"
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900"
            />
          </div>

          {/* Message */}
          <div>
            <label htmlFor="message" className="block mb-1 font-medium text-sm">
              Your Message
            </label>
            <textarea
              id="message"
              rows={5}
              required
              placeholder="Write your message here..."
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gray-900 text-white py-3 rounded-md font-medium hover:bg-gray-800 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </main>
  )
}
