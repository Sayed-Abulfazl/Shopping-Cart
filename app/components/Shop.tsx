import { productList } from '../data/item'
import ProductItem from './ProductItem'

export default function Shop() {
    return(
        <div>
            <div className="grid mt-16 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {productList.map((product) => (
                    <ProductItem key={product.id} product={product} />
                ))}
            </div>
        </div>
    )
}