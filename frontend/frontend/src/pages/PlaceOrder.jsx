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
            key: import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_live_RL2wqTlyLM6QB9',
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

                // stripe removed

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
        <div className="min-h-screen bg-gradient-to-br from-[#933757]/5 via-white to-[#933757]/5 py-8">
            <div className="max-w-7xl mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="inline-block px-6 py-3 bg-[#933757]/10 rounded-full mb-4">
                        <span className="text-[#933757] text-sm font-semibold">✨ Secure Checkout</span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#933757] to-[#7a2d47] mb-4">
                        Complete Your Order
                    </h1>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Fill in your delivery information and choose your preferred payment method
                    </p>
                </div>

                <form onSubmit={onSubmitHandler} className='flex flex-col lg:flex-row justify-between gap-8'>
                    <div className='flex flex-col gap-6 w-full lg:max-w-[500px] bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-[#933757]/20'>
                        <div className='text-center mb-6'>
                            <h2 className="text-2xl font-bold text-[#933757] mb-2">📦 Delivery Information</h2>
                            <p className="text-gray-600">Where should we deliver your order?</p>
                        </div>
                        <div className='flex gap-4'>
                            <input required onChange={onChangeHandler} name='firstName' value={formData.firstName} className='border-2 border-[#933757]/20 rounded-xl py-3 px-4 w-full focus:border-[#933757] focus:outline-none transition-colors duration-300' type="text" placeholder='First name' />
                            <input required onChange={onChangeHandler} name='lastName' value={formData.lastName} className='border-2 border-[#933757]/20 rounded-xl py-3 px-4 w-full focus:border-[#933757] focus:outline-none transition-colors duration-300' type="text" placeholder='Last name' />
                        </div>
                        <input required onChange={onChangeHandler} name='email' value={formData.email} className='border-2 border-[#933757]/20 rounded-xl py-3 px-4 w-full focus:border-[#933757] focus:outline-none transition-colors duration-300' type="email" placeholder='Email address' />
                        <input required onChange={onChangeHandler} name='street' value={formData.street} className='border-2 border-[#933757]/20 rounded-xl py-3 px-4 w-full focus:border-[#933757] focus:outline-none transition-colors duration-300' type="text" placeholder='Street address' />
                        <div className='flex gap-4'>
                            <input required onChange={onChangeHandler} name='city' value={formData.city} className='border-2 border-[#933757]/20 rounded-xl py-3 px-4 w-full focus:border-[#933757] focus:outline-none transition-colors duration-300' type="text" placeholder='City' />
                            <input onChange={onChangeHandler} name='state' value={formData.state} className='border-2 border-[#933757]/20 rounded-xl py-3 px-4 w-full focus:border-[#933757] focus:outline-none transition-colors duration-300' type="text" placeholder='State' />
                        </div>
                        <div className='flex gap-4'>
                            <input required onChange={onChangeHandler} name='zipcode' value={formData.zipcode} className='border-2 border-[#933757]/20 rounded-xl py-3 px-4 w-full focus:border-[#933757] focus:outline-none transition-colors duration-300' type="text" placeholder='Zipcode' />
                            <input required onChange={onChangeHandler} name='country' value={formData.country} className='border-2 border-[#933757]/20 rounded-xl py-3 px-4 w-full focus:border-[#933757] focus:outline-none transition-colors duration-300' type="text" placeholder='Country' />
                        </div>
                        <input required onChange={onChangeHandler} name='phone' value={formData.phone} className='border-2 border-[#933757]/20 rounded-xl py-3 px-4 w-full focus:border-[#933757] focus:outline-none transition-colors duration-300' type="text" placeholder='Phone number' />
                    </div>

                    <div className='w-full lg:max-w-[400px]'>
                        <div className='bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-[#933757]/20'>
                            <CartTotal />
                        </div>

                        <div className='mt-8 bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-[#933757]/20'>
                            <div className='text-center mb-6'>
                                <h2 className="text-2xl font-bold text-[#933757] mb-2">💳 Payment Method</h2>
                                <p className="text-gray-600">Choose your preferred payment option</p>
                            </div>
                            
                            <div className='flex gap-4 flex-col'>
                                <div onClick={() => setMethod('razorpay')} className={`flex items-center gap-4 border-2 p-4 rounded-xl cursor-pointer transition-all duration-300 ${method === 'razorpay' ? 'border-[#933757] bg-[#933757]/5' : 'border-gray-200 hover:border-[#933757]/50'}`}>
                                    <div className={`w-5 h-5 border-2 rounded-full flex items-center justify-center ${method === 'razorpay' ? 'border-[#933757] bg-[#933757]' : 'border-gray-300'}`}>
                                        {method === 'razorpay' && <div className="w-2 h-2 bg-white rounded-full"></div>}
                                    </div>
                                    <img className='h-6' src={assets.razorpay_logo} alt="Razorpay" />
                                    <span className="text-gray-700 font-medium">Online Payment</span>
                                </div>
                                
                                <div onClick={() => setMethod('cod')} className={`flex items-center gap-4 border-2 p-4 rounded-xl cursor-pointer transition-all duration-300 ${method === 'cod' ? 'border-[#933757] bg-[#933757]/5' : 'border-gray-200 hover:border-[#933757]/50'}`}>
                                    <div className={`w-5 h-5 border-2 rounded-full flex items-center justify-center ${method === 'cod' ? 'border-[#933757] bg-[#933757]' : 'border-gray-300'}`}>
                                        {method === 'cod' && <div className="w-2 h-2 bg-white rounded-full"></div>}
                                    </div>
                                    <span className="text-2xl">💰</span>
                                    <span className="text-gray-700 font-medium">Cash on Delivery</span>
                                </div>
                            </div>

                            <div className='w-full mt-8'>
                                <button type='submit' className='w-full bg-[#933757] hover:bg-[#7a2d47] text-white px-8 py-4 text-lg font-bold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl'>
                                    <span className="flex items-center justify-center gap-2">
                                        <span>🚀</span>
                                        <span>PLACE ORDER</span>
                                    </span>
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default PlaceOrder
