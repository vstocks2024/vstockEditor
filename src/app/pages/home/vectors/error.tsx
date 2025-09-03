'use client';
 import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { startTransition, useEffect } from 'react';
 
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {


    const router=useRouter();
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error)
  }, [error])
 
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div>
            <div className="text-center">
              <h1 className="text-4xl font-extrabold text-red-500">OOPS!! Something went wrong</h1>
              <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
                {error.message || 'Something went wrong!'}
              </h2>
              <p className="mt-4 text-lg text-gray-500">{typeof error.cause === 'string'
                  ? error.cause
                  : 'An unexpected error has occurred.'}</p>
            </div>
            
            <div className="mt-10 flex space-x-4 justify-center">
              <Link
                href="/"
                className="px-4 py-2 text-sm font-medium text-white bg-red-500 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-400 transition-colors duration-200"
              >
                Go back home
              </Link>
              
              <button
                       onClick={ () =>{
            startTransition(()=>{
            router.refresh();
            reset();                
            })
          }}
                className="px-4 py-2 cursor-pointer text-sm font-medium text-red-700 bg-red-100 rounded-md hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-400 transition-colors duration-200"
              >
                Try again
              </button>
            </div>
            
            {process.env.NODE_ENV === 'development' && (
              <div className="mt-8 p-4 bg-gray-100 rounded-md">
                <h3 className="text-sm font-medium text-gray-800">Error Details</h3>
                <p className="mt-2 text-sm text-gray-500">
                  Status Code:
                </p>
                
                  <p className="mt-2 text-sm text-gray-500">Message: {error?.message}</p>
                
              </div>
            )}
          </div>
        </div>
      </div>
    
  )
}


  