import Link from "next/link";

export default function Success () {
    return(
        <div>
            <div className="flex justify-start items-center flex-col gap-6 mt-4">
                <p className="text-2xl sm:text-3xl">سفارش شما موفقانه ثبت شد</p>
                <Link href={'/'} className="bg-slate-500 px-2 py-1 rounded-lg cursor-pointer">برگشت به فروشگاه</Link >
            </div>
        </div>
    )
}