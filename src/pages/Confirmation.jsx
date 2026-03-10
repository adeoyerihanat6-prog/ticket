import React from 'react'

const Confirmation = () => {


  const data = JSON.parse(localStorage.getItem("bookingDetails") || "{}")
  const ticketData = JSON.parse(localStorage.getItem("ticketData") || "{}")
  const total = JSON.parse(localStorage.getItem(("total")) || 0)
  const quantity = JSON.parse(localStorage.getItem("quantity") || {})
  // const quantity = JSON.parse(localStorage.getItem("quantity"))
  // const total = Number(ticketData?.regular) + Number(ticketData?.vip) + Number(ticketData?.student);
  

  return (
    <div className='flex flex-col items-center justify-center text-center min-h-[80vh] space-y-6 p-6 rounded-lg shadow-md text-gray-600'>
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold text-blue-600 mb-2">TechCon 2026</h1>
       

        <p><strong>Name:</strong> {data?.name}</p>
        <p><strong>Email:</strong> {data?.email}</p>
        <p><strong>Phone:</strong> {data?.phone}</p>
        <p><strong>Ticket type:</strong></p>
         <ul className="text-sm mt-1">
  {Object.entries(ticketData).map(([type, value]) => (
    value > 0 && (
      <li key={type}>
        {type.charAt(0).toUpperCase() + type.slice(1)}
      </li>
    )
  ))}
</ul>
        
       
<p><strong>Quantity:</strong></p>

<ul className="text-sm mt-1">
  {Object.entries(quantity).map(([type, value]) => (
    value > 0 && (
      <li key={type}>
        {type.charAt(0).toUpperCase() + type.slice(1)} : {value}
      </li>
    )
  ))}
</ul>        
        <p><strong>Total Cost:</strong> {total}</p>


         <h2 className="text-2xl font-bold mb-4">
          Booking Successful 🎉
        </h2>
      </div>
    </div>
  )
}

export default Confirmation