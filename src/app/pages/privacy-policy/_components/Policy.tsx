import React, { memo } from 'react'

const Policy=()=> {
  return (<div  className='mt-10 mb-8'>
    <h1 className='text-2xl font-bold mb-4'>Privacy Policy</h1>
    <p className='mb-2'>Last updated: May 28, 2025</p>
    <p className='mb-4'>This Privacy Policy describes how your personal information is collected, used, and shared when you visit or make a purchase from our website.</p>
    
    <h2 className='text-xl font-semibold mb-2'>Information We Collect</h2>
    <p className='mb-4'>We collect information about you when you visit our site, make a purchase, or interact with us in other ways. This includes:</p>
    <ul className='list-disc pl-5 mb-4'>
      <li>Personal details (name, email address, etc.)</li>
      <li>Payment information (credit card , debit card and UPI details)</li>
      <li>Browsing data (IP address, browser type, etc.)</li>
    </ul>

    <h2 className='text-xl font-semibold mb-2'>How We Use Your Information</h2>
    <p className='mb-4'>We use the information we collect to:</p>
    <ul className='list-disc pl-5 mb-4'>
      <li>Process and fulfill your orders</li>
      <li>Communicate with you about your order or account</li>
      <li>Improve our website and services</li>
    </ul>

    <h2 className='text-xl font-semibold mb-2'>Sharing Your Information</h2>
    <p className='mb-4'>We do not share your personal information with third parties except as necessary to fulfill your order or as required by law.</p>

    <h2 className='text-xl font-semibold mb-2'>Your Rights</h2>
    <p className='mb-4'>You have the right to access, correct, or delete your personal information. You can also object to the processing of your data in certain circumstances.</p>

    <h2 className='text-xl font-semibold mb-2'>Changes to This Policy</h2>
    <p className='mb-4'>We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated effective date.</p>
  </div>)
}

export default  memo(Policy);