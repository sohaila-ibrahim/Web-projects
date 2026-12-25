import React from 'react'

export default function Child({ props }) {
    //to avoid error in case props not sent
    const product = props.productDetails || {};
    //destructure product details from props
    let { id, Count, productName, price, color, onSale } = product;

    return (
        <div className='border-2 m-5 p-5 rounded-lg shadow-lg'>
            <div className='text-center relative p-6 shadow-2xl rounded-lg bg-gray-300'>
                {/* to show all data for products */}
                <h1>{props.productIndex}</h1>
                <h4>ProductName: {productName}</h4>
                <h4>Price: {price}</h4>
                <h4>Count : {Count}</h4>
                <h4>Color : {color}</h4>
                {onSale == true ? <div className='sale'>Sale</div> : null}
                {/* {onSale && <div className='sale'>Sale</div>} */}

                <button onClick={() => props.delete(props.productIndex)} className='btn-outLine bg-red-600 text-red-600 hover:bg-red-700'>Delete</button>

                <button onClick={() => props.update(props.productIndex)}
                    className='btn-outLine text-blue-400 hover:bg-blue-600 bg-blue-400'>Update</button>

            </div>
        </div>
    )
}
