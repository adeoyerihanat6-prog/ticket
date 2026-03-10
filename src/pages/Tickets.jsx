import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Tickets = () => {

  
  const PRICE = {
    regular: 15000,
    vip: 40000,
    student: 8000
  };

  
  const [selected, setSelected] = useState({
    regular: false,
    vip: false,
    student: false
  });

  
  const [quantity, setQuantity] = useState({
    regular: 0,
    vip: 0,
    student: 0
  });

  
  const [cost, setCost] = useState({
    regular: 0,
    vip: 0,
    student: 0
  });

  
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 0
    }).format(amount);
  };

  
  const toggleTicket = (type) => {
    setSelected(prev => {
      const newState = {
        ...prev,
        [type]: !prev[type]
      };

     
      if (!newState[type]) {
        setQuantity(q => ({ ...q, [type]: 0 }));
        setCost(c => ({ ...c, [type]: 0 }));
      }

      return newState;
    });
  };


  const handleQuantity = (type, value) => {
    const qty = Number(value) || 0;

    setQuantity(prev => ({
      ...prev,
      [type]: qty
    }));

    if (selected[type]) {
      setCost(prev => ({
        ...prev,
        [type]: qty * PRICE[type]
      }));
    }
  };

  
  useEffect(() => {
    const newCost = {};

    Object.keys(selected).forEach(type => {
      newCost[type] = selected[type]
        ? quantity[type] * PRICE[type]
        : 0;
    });

    setCost(newCost);

  }, [selected, quantity]);

 
  useEffect(() => {
    const ticketData = {
      regular: cost.regular,
      vip: cost.vip,
      student: cost.student
    };

    const total =
      cost.regular + cost.vip + cost.student;

    localStorage.setItem("ticketData", JSON.stringify(ticketData));
    localStorage.setItem("total", JSON.stringify(total));
    localStorage.setItem("quantity", JSON.stringify(quantity));

  }, [cost, quantity]);

  const total =
    cost.regular + cost.vip + cost.student;

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-6">

      <table className={`w-full max-w-4xl border rounded-lg overflow-hidden shadow-lg ${selected.regular || selected.vip || selected.student ? "bg-white text-gray-600" : "bg-gray-100 text-gray-600" }`}>

        <thead className="bg-gray-100 hidden md:table-header-group">
          <tr>
            <th className="p-3 border">Ticket Type</th>
            <th className="p-3 border">Price</th>
            <th className="p-3 border">Quantity</th>
            <th className="p-3 border">Cost</th>
          </tr>
        </thead>

        <tbody>

          {["regular", "vip", "student"].map(type => (
            <tr key={type} className="block md:table-row">

              <td className="border p-3 block md:table-cell">
                <label className="flex items-center gap-2 cursor-pointer">

                  <input
                    type="checkbox"
                    checked={selected[type]}
                    onChange={() => toggleTicket(type)}
                  />

                  {type.charAt(0).toUpperCase() + type.slice(1)}

                </label>
              </td>

              <td className="border p-3 block md:table-cell">
                {formatCurrency(PRICE[type])}
              </td>

              <td className="border p-3 block md:table-cell">
                <input
                  type="number"
                  className="w-full p-2 border rounded"
                  value={quantity[type]}
                  disabled={!selected[type]}
                  onChange={(e) =>
                    handleQuantity(type, e.target.value)
                  }
                />
              </td>
 
              <td className="border p-3 block md:table-cell font-semibold">
                {formatCurrency(cost[type])}
              </td>

            </tr>
          ))}

        </tbody>

        <tfoot>
          <tr>
            <td colSpan="4" className="p-4 text-right font-bold text-xl">
              Total : {formatCurrency(total)}
            </td>
          </tr>
        </tfoot>

      </table>

      <Link to="/form">
        <button
          disabled={total === 0}
          className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition disabled:opacity-50">
          Proceed to Payment
        </button>
      </Link>

    </div>
  );
};

export default Tickets;