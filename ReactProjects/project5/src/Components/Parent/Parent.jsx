import React, { useState } from 'react'
import Child from '../Child/Child'  //to show all products

export default function Parent() {

    //create array of objects to hold all products
    const [Products, setProducts] = useState([
        { id: 0, Count: 11, productName: "realme 14 pro plus", price: 49999, color: "White", onSale: true },
        {
            id: 344, Count: 11, productName: "realme 14 pro plus", price:
                49999, color: "Black", onSale: false
        },
        {
            id: 3457, Count: 11, productName: "realme 14 pro plus", price:
                49999, color: "White", onSale: true
        },
        { id: 1, Count: 67, productName: "iPhone 14 pro max", price: 129999, color: "Black", onSale: false },
        { id: 3, Count: 6, productName: "Samsung S23 ultra", price: 109999, color: "Silver", onSale: true },
        { id: 4, Count: 8, productName: "Oneplus 11R", price: 39999, color: "Blue", onSale: false },
    ]);


    // function to delete product by id
    // function deleteProduct(id) {
    // create a copy from products to avoid direct mutation on state
    // let myProdycts = structuredClone(Products);
    // filter all products except the one to be deleted
    // // let myProducts = myProdycts.filter((product) => product.id != id);
    // setProducts(myProducts) //call   ==> update re-render
    // setProducts(Products.filter((product) => product.id !== id));
    // }

    // function to update product count by index
    function deleteProduct(index) {
        // create a copy from products to avoid direct mutation on state
        let myProducts = structuredClone(Products);
        //delete product by index
        myProducts.splice(index, 1);
        setProducts(myProducts); //call   ==> update re-render
    }


    // function to update product count by id
    // function updateProduct(id) {
    // console.log('update');
    // let myProducts = structuredClone(Products);
    // to find product by id that has the same id 
    // let product = myProducts.find(product => product.id === id);
    // if (product) {
    // product.Count += 1;
    // setProducts(myProducts) //call ==>update re-render
    // }

    // }

    // function to update product count by index
    function updateProduct(index) {
        // create a copy from products to avoid direct mutation on state
        let myProducts = structuredClone(Products);
        //update product count ==>increase 1 by index 
        myProducts[index].Count += 1;
        setProducts(myProducts); //call ==>update re-render
    }


    return <>

        {/* <Child x={Product} y={Price} z={Color} /> */}
        <div className="container mx-auto text-center mt-10">
            {/* to collect products with others */}
            <div className='row'>
                {Products.map((product, index) =>
                    <Child key={product.id} props={{
                        productIndex: index, delete: deleteProduct
                        , update: updateProduct, productDetails: product
                    }}
                    />)}
            </div>

        </div>

    </>

}
