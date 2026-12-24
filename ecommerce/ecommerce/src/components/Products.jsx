import React from "react";
import { useGetAllProductsQuery } from "../apis/dummyDataApi";
import styles from "./products.module.css"

const Products = () => {

    const {data} = useGetAllProductsQuery();
    console.log(data);

    return (
        <div className={styles.products}>
            {
                data?.products?.map((product)=>(
                    <div>
                        <img src={product.images[0]} alt="" />
                        <h5>{product.description}</h5>
                        <p>{product.price}</p>
                    </div>
                ))
            }
            </div>
    )
}

export default Products