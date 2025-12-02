import React from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/common/Header'
import Footer from '../components/common/Footer'
import SignupForm from '../components/auth/SignupForm'

export default function Signup() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      
      <div className="flex-grow flex justify-center items-center px-4 py-8">
        <div className="max-w-md w-full bg-white rounded-lg shadow-md p-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
            Create Account
          </h2>
          
          <SignupForm />
          
          <div className="text-center mt-6">
            <p className="text-gray-600">
              Already have an account?{' '}
              <Link to="/login" className="text-blue-600 hover:text-blue-700 font-semibold">
                Login
              </Link>
            </p>
          </div>
          
          <div className="text-center mt-4">
            <Link to="/camera" className="text-gray-600 hover:text-gray-800 font-semibold">
              Try without sign-up
            </Link>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  )
}