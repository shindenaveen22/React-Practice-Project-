import { useEffect } from "react";
import { productList } from "../utility/data.js";
import ProductDetail from "./ProductDetail.jsx";



function ProductList ({selectcat,onupdate}){
const product = productList;

const selectCategory=selectcat;

const filteredProduct = selectCategory
    ? product.filter(item => item.category === Number(selectCategory))
    : product;

useEffect(() => {
    onupdate(filteredProduct.length);
}, [filteredProduct.length, onupdate]);
    return(
    <div className="table-responsive">
        <table className="table table-striped table-hover">
            <thead>
                <tr>
                    <th>Product Id</th>
                    <th>Product Name</th>
                    <th>Price</th>
                    <th>Product Code</th>
                    <th>Category</th>
                    <th>View</th>
                </tr>
            </thead>
            <tbody>
                {filteredProduct.map((prod)=>(
                   <ProductDetail product={prod} key={prod.productId} />
                ))}
            </tbody>
        </table>
    </div>
    )
}

export default ProductList;

 