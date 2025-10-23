import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Title from '../components/Title'
import CartTotal from '../components/CartTotal'
import { assets } from '../assets/assets'
import { ShopContext } from '../context/ShopContextProvider'
import axios from 'axios'
import { toast } from 'react-toastify'

const PlaceOrder = () => {
  const navigate = useNavigate()
  const [method, setMethod] = useState('razorpay');
  const { backendUrl, token, cartItems, setCartItems, getCartAmount, delivery_fee, products } = useContext(ShopContext);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    zipcode: '',
    country: '',
    phone: ''
  })

  const onChangeHandler = (event) => {
    const { name, value } = event.target;
    setFormData(data => ({ ...data, [name]: value }))
  }

  const loadRazorpay = () => new Promise((resolve, reject) => {
    if (window.Razorpay) return resolve();
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load Razorpay'));
    document.body.appendChild(script);
  });

  const initPay = async (order) => {
    try { await loadRazorpay(); } catch (e) {
      toast.error('Unable to load payment gateway');
      return;
    }

    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: 'Order Payment',
      description: 'Order Payment',
      order_id: order.id,
      theme: { color: '#ec4899' },
      prefill: {
        name: `${formData.firstName} ${formData.lastName}`.trim(),
        email: formData.email,
        contact: formData.phone,
      },
      handler: async (response) => {
        try {
          const { data } = await axios.post(`${backendUrl}/api/order/verifyRazorpay`, response, { headers: { token } })
          if (data.success) {
            navigate('/orders')
            setCartItems({})
          }
        } catch (error) {
          console.log(error)
          toast.error(error.message || 'Payment verification failed')
        }
      }
    }
    const rzp = new window.Razorpay(options)
    rzp.open()
  }

  const onSubmitHandler = async (event) => {
    event.preventDefault()
    try {
      let orderItems = []

      for (const items in cartItems) {
        for (const item in cartItems[items]) {
          if (cartItems[items][item] > 0) {
            const itemInfo = JSON.parse(JSON.stringify(products.find(product => product._id === items)))
            if (itemInfo) {
              itemInfo.size = item
              itemInfo.quantity = cartItems[items][item]
              orderItems.push(itemInfo)
            }
          }
        }
      }

      let orderData = {
        address: formData,
        items: orderItems,
        amount: getCartAmount() + delivery_fee
      }

      switch (method) {
        case 'cod':
          const response = await axios.post(`${backendUrl}/api/order/place`, orderData, { headers: { token } })
          if (response.data.success) {
            setCartItems({})
            navigate('/orders')
          } else {
            toast.error(response.data.message)
          }
          break;

        case 'razorpay':
          const responseRazorpay = await axios.post(`${backendUrl}/api/order/razorpay`, orderData, { headers: { token } })
          if (responseRazorpay.data?.success && responseRazorpay.data?.order?.id) {
            initPay(responseRazorpay.data.order)
          } else {
            toast.error(responseRazorpay.data?.message || 'Failed to initialize payment')
          }
          break;

        default:
          break;
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  return (
    <form 
      onSubmit={onSubmitHandler} 
      className="flex flex-col sm:flex-row justify-between gap-8 pt-8 sm:pt-14 min-h-[80vh] border-t bg-gray-50"
    >
      {/* Delivery Information */}
      <div className="flex flex-col gap-5 w-full sm:max-w-[500px] bg-white p-6 rounded-2xl shadow-md">
        <div className="text-2xl font-semibold mb-3">
          <Title text1={'DELIVERY'} text2={'INFORMATION'} />
        </div>

        <div className="flex gap-3">
          <input 
            required onChange={onChangeHandler} name='firstName' value={formData.firstName} 
            className="border border-gray-300 rounded-lg py-3 px-4 w-full text-base" type="text" placeholder="First name" 
          />
          <input 
            required onChange={onChangeHandler} name='lastName' value={formData.lastName} 
            className="border border-gray-300 rounded-lg py-3 px-4 w-full text-base" type="text" placeholder="Last name" 
          />
        </div>

        <input required onChange={onChangeHandler} name='email' value={formData.email} className="border border-gray-300 rounded-lg py-3 px-4 w-full text-base" type="email" placeholder="Email address" />
        <input required onChange={onChangeHandler} name='street' value={formData.street} className="border border-gray-300 rounded-lg py-3 px-4 w-full text-base" type="text" placeholder="Street" />

        <div className="flex gap-3">
          <input required onChange={onChangeHandler} name='city' value={formData.city} className="border border-gray-300 rounded-lg py-3 px-4 w-full text-base" type="text" placeholder="City" />
          <input onChange={onChangeHandler} name='state' value={formData.state} className="border border-gray-300 rounded-lg py-3 px-4 w-full text-base" type="text" placeholder="State" />
        </div>

        <div className="flex gap-3">
          <input required onChange={onChangeHandler} name='zipcode' value={formData.zipcode} className="border border-gray-300 rounded-lg py-3 px-4 w-full text-base" type="text" placeholder="Zipcode" />
          <input required onChange={onChangeHandler} name='country' value={formData.country} className="border border-gray-300 rounded-lg py-3 px-4 w-full text-base" type="text" placeholder="Country" />
        </div>

        <input required onChange={onChangeHandler} name='phone' value={formData.phone} className="border border-gray-300 rounded-lg py-3 px-4 w-full text-base" type="text" placeholder="Phone" />
      </div>

      {/* Cart Total & Payment */}
      <div className="flex-1">
        <div className="bg-white p-6 rounded-2xl shadow-md">
          <CartTotal />
        </div>

        <div className="mt-10 bg-white p-6 rounded-2xl shadow-md">
          <Title text1={'PAYMENT'} text2={'METHOD'} />
          <div className="flex gap-4 flex-col lg:flex-row mt-4">
            <div 
              onClick={() => setMethod('razorpay')} 
              className={`flex items-center gap-3 border rounded-xl p-4 px-6 cursor-pointer transition 
                ${method === 'razorpay' ? 'border-pink-600 bg-pink-50' : 'border-gray-200'}`}
            >
              <p className={`min-w-4 h-4 border rounded-full ${method === 'razorpay' ? 'bg-pink-600' : ''}`}></p>
              <img className="h-6 mx-4" src={assets.razorpay_logo} alt="Razorpay" />
            </div>

            <div 
              onClick={() => setMethod('cod')} 
              className={`flex items-center gap-3 border rounded-xl p-4 px-6 cursor-pointer transition 
                ${method === 'cod' ? 'border-pink-600 bg-pink-50' : 'border-gray-200'}`}
            >
              <p className={`min-w-4 h-4 border rounded-full ${method === 'cod' ? 'bg-pink-600' : ''}`}></p>
              <p className="text-gray-700 text-base font-medium mx-4">Cash on Delivery</p>
            </div>
          </div>

          <div className="w-full text-end mt-8">
            <button 
              type="submit" 
              className="bg-[#933757] hover:bg-[#752d46] text-white px-20 py-4 text-lg font-semibold rounded-xl shadow-lg transition"
            >
              PLACE ORDER
            </button>
          </div>
        </div>
      </div>
    </form>
  )
}

export default PlaceOrder
