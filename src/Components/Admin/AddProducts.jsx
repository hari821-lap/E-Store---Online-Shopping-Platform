import React, { useEffect, useState } from 'react'
import '../../assets/Styles/addproducts.css'
import { useNavigate, useParams } from 'react-router-dom'
import productAPI from '../../utils/api'

const AddProducts = () => {

    const params = useParams()
    const navigate = useNavigate()
    let [newproducts, setNewProducts] = useState({
        id: "",
        name: "",
        price: "",
        category: "",
        description: "",
        imageUrl: "",
        rating: "",
        quantity: ""
    })

    useEffect(() => {
        if (params.id) {
            productAPI.getById(params.id)
                .then(product => {
                    setNewProducts({
                        id: product.id,
                        name: product.name || "",
                        price: product.price?.toString() || "",
                        category: product.category || "",
                        description: product.description || "",
                        imageUrl: product.imageUrl || "",
                        rating: product.rating?.toString() || "",
                        quantity: product.quantity?.toString() || ""
                    })
                })
                .catch(error => {
                    console.error('Error fetching product:', error)
                    alert('Failed to load product')
                })
        }
    }, [params.id])

    let handleInput = (e) => {
        let keyName = e.target.name;
        let KeyValue = e.target.value;
        setNewProducts({
            ...newproducts,
            [keyName]: KeyValue
        });
    };

    let handleSubmit = async (e) => {
        e.preventDefault()
        let bool = window.confirm(params.id ? "Do you want to save changes to this product?" : "Do you want to add this product?")
        if (!bool) {
            alert("Action cancelled")
            return
        }

        const preparedProduct = {
            name: newproducts.name,
            price: Number(newproducts.price) || 0,
            description: newproducts.description,
            imageUrl: newproducts.imageUrl,
            category: newproducts.category,
            rating: Number(newproducts.rating) || 0,
            quantity: Number(newproducts.quantity) || 0
        }

        try {
            if (params.id) {
                await productAPI.update(params.id, preparedProduct)
                alert('Product updated successfully')
            } else {
                await productAPI.create(preparedProduct)
                alert('Product added successfully')
            }
            navigate('/adminportal/products')
        } catch (error) {
            console.error('Error saving product:', error)
            alert('Failed to save product. Please try again.')
        }
    }


    return (
        <>
            <div className="addproducts">
                <h1>Add Product</h1>
                <div className="container">
                    <form >
                        <div className="inputs">

                            <input
                                type='text'
                                placeholder='Enter the Product Name'
                                name="name"
                                value={newproducts.name}
                                onChange={handleInput}
                            />

                            <input
                                type='number'
                                placeholder='Enter the price'
                                name="price"
                                value={newproducts.price}
                                onChange={handleInput}
                            />
                            <select name="category" value={newproducts.category} onChange={handleInput}>
                                <option value="">----Select category---</option>
                                <option value="men's clothing">men's clothing</option>
                                <option value="jewelery">Jewelery</option>
                                <option value="electronics">electronices</option>
                                <option value="women's clothing">women's clothing</option>
                            </select>
                            <input type="text"
                                placeholder="Enter the description"
                                name="description"
                                value={newproducts.description}
                                onChange={handleInput}
                            />

                            <input type="text"
                                placeholder='Enter Image URL'
                                name="imageUrl"
                                value={newproducts.imageUrl}
                                onChange={handleInput}
                            />

                            <input
                                type="number"
                                placeholder="Enter rating"
                                name="rating"
                                value={newproducts.rating}
                                onChange={handleInput}
                            />

                            <input
                                type="number"
                                placeholder="Enter quantity"
                                name="quantity"
                                value={newproducts.quantity}
                                onChange={handleInput}
                            />

                            <button className='add' onClick={handleSubmit} type='submit'>
                                {params.id ? 'Update Product' : 'Add Product'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}

export default AddProducts
