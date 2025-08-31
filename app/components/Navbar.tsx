"use client"

import { useContext, useState } from 'react'
import { BsCart } from 'react-icons/bs'
import ModalShop from './modals/ModalShop';
import { cartContext } from '../context/CartContext';

export default function Navbar() {

    const cart = useContext(cartContext);

    const productCounts = cart.items.reduce((previousValue, currentValue,) => previousValue + currentValue.quantity ,0)

    const [showModalCart, setShowModalCart] = useState(false);

    const toggleModalShop = () => {
        setShowModalCart(showModalCart ? false : true);
    }

    return (
        <div className="mb-3">
            <div className="w-[100%] py-2 border-b-1 border-slate-300">
                <div className='flex justify-end'>
                    <div 
                        onClick={toggleModalShop}
                        className='FCC py-1 px-5 text-[14px] sm:text-[18px] lg:text-[24px] gap-2 border-1 border-slate-50 rounded-xl cursor-pointer hover:bg-slate-400'
                    >
                        <span className=''> ({productCounts}) </span>
                        <BsCart />
                        <p>سبد خرید</p>
                    </div>
                </div>
            </div>
            {showModalCart && 
                <ModalShop toggleModalShop={toggleModalShop} productCounts={productCounts} />
            }
        </div>
    )
}