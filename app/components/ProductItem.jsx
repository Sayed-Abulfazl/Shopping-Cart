"use client"

import { useContext } from "react";
import { cartContext } from "../context/CartContext";

function ProductItem({ product }) {

    const cart = useContext(cartContext);

    const productQuantity = cart.getProductQuantity(product.id);

    return (
        <div className="FCC">
            <div className="bg-[#1a1c1e] flex-col gap-3 p-4 FCC">
                <div className="py-3">
                    <img
                        src={product.image}
                        className=" rounded-sm h-[200px] w-[300px] "
                        style={{ objectFit: "cover" }}
                    />
                </div>
                <div className="flex gap-2 w-[100%] items-end justify-center flex-col">
                    <p className="text-xl font-light"> {product.title} </p>
                    <p className="text-lg" dir="rtl"> {product.price} افغانی </p>
                </div>
                {
                    productQuantity > 0 ? (
                        <>
                            <div className="flex justify-around items-center w-full ">
                                <div>
                                    {productQuantity} :تعداد
                                </div>
                                <div className="flex gap-3">
                                    <button onClick={() => cart.addItemToCart(product.id)} className="px-2 py-1 text-sm border-1 border-white cursor-pointer bg-black hover:bg-[rgba(255,255,255,0.5)] rounded-sm font-semibold">+</button>
                                    <button onClick={() => cart.removeItemFromCart(product.id)} className="px-2 py-1 text-sm border-1 border-white cursor-pointer bg-black hover:bg-[rgba(255,255,255,0.5)] rounded-sm font-semibold">–</button>
                                </div>
                            </div>
                            <div>
                                <div 
                                    onClick={() => cart.deleteFromCart(product.id)}
                                    className="px-2 py-1 bg-red-100 my-3 text-red-700 hover:text-white cursor-pointer rounded-lg hover:bg-red-500">
                                    حذف از سبد خرید
                                </div>
                            </div>
                        </>
                    ) : (
                        <button
                            onClick={() => cart.addItemToCart(product.id)}
                            className="cursor-pointer text-sm px-2 py-2 bg-[#111] border-1 border-slate-900 shadow-2xl shadow-slate-900">
                            افزودن به سبد خرید
                        </button>
                    )
                }
            </div>
        </div>
    )
}
export default ProductItem;