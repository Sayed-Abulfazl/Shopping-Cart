'use client'

import { useContext, useState } from 'react';
import { RiCloseFill, RiEmotionUnhappyFill, RiEmotionUnhappyLine } from 'react-icons/ri'
import { cartContext } from '../../context/CartContext';

import CartProducts from '../CartProducts'
import Link from 'next/link';

function ModalShop({ toggleModalShop, productCounts }) {

    const cart = useContext(cartContext)

    const [close, setClose] = useState(false);

    const closeModal = () => {
        setClose(true);
        setTimeout(() => {
            toggleModalShop();
        }, 250)
    }

    return (
        <div
            className="inset-0 fixed flex justify-center items-start bg-[rgba(0,0,0,0.6)]"
            onClick={closeModal}
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className={`bg-slate-300 ${close ? "closeModalShop" : "openModalShop"}  mt-7 sm:m-0 md:mt-7 rounded-t-lg px-4 py-2 mx-auto text-black w-[90%] sm:[70%] lg:w-[60%]`}>
                <div className='flex justify-between flex-row-reverse'>
                    <div className='FCC flex-row-reverse gap-3'>
                        <p className='text-2xl font-bold mt-2'>سبد خرید</p>
                    </div>

                    <div>
                        <RiCloseFill
                            className='text-4xl cursor-pointer text-red-700'
                            onClick={closeModal} />
                    </div>
                </div>

                <div className=''>
                    {
                        productCounts > 0 ? (
                            <>
                                <div dir='rtl' className='mt-4 grid grid-cols-1 sm:grid-cols-2 max-h-[400px] md:max-h-[400px] sm:max-h-[100px] overflow-y-scroll'>
                                    {cart.items.map((item) => (
                                        <CartProducts key={item.id} id={item.id} quantity={item.quantity} />
                                    ))}
                                </div>
                                <p className='text-lg p-3 sm:text-xl'>
                                    <span className='font-semibold text-yellow-800'> مجموع قیمت: </span>
                                    <span className='font-light text-slate-700'> {cart.getTotalAmount()} افغانی </span>
                                </p>
                                <div className='FCC'>
                                    <Link 
                                        className='border-green-700 border-3 text-green-700 font-semibold px-3 py-1 hover:bg-green-900 hover:border-green-900 TD hover:text-white rounded-lg cursor-pointer my-2'
                                        href={'/success'}>ثبت سفارش</Link>
                                </div>
                            </>
                        )
                            : (
                                <div className='flex my-2 justify-center text-5xl'>
                                    <RiEmotionUnhappyLine />
                                </div>
                            )
                    }
                </div>

            </div>
        </div>
    )
}
export default ModalShop;