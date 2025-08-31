"use client"

import { useContext } from 'react'
import { getProductData } from '../data/item'

import { cartContext } from '../context/CartContext'

function CartProduct({ id, quantity }) {


    const cart = useContext(cartContext)

    const productData = getProductData(id)

    return (
        <>
            <div dir='' className='flex m-5 flex-col justify-center items-start gap-2 border-r-4 border-slate-500 py-1 pr-5 hover:border-orange-600 TD'>
                <p>
                    <span className='font-semibold text-slate-800'>اسم محصول:</span>
                    <span> {productData.title} </span>
                </p>
                <p>
                    <span className='font-semibold text-slate-800'>تعداد:</span>
                    <span> {quantity} </span>
                </p>
                <p>
                    <span className='font-semibold text-slate-800'>قیمت مجموعی:</span>
                    <span> {quantity * productData.price} </span>
                </p>
                <button className='cursor-pointer mb-4 p-1 bg-orange-700 text-white rounded-lg px-2' onClick={() => cart.deleteFromCart(id)} >حذف</button>
            </div>
        </>
    )
}

export default CartProduct;