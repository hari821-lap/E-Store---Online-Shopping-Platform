import React, { useEffect, useState } from 'react'
import '../../assets/Styles/products.css'
import { useNavigate } from 'react-router-dom'
import productAPI from '../../utils/api'

const Products = () => {
  let [products, setProduct] = useState([])
  let navigate = useNavigate()

  let fetchApi = async () => {
    try {
      const data = await productAPI.getAll()
      setProduct(data)
    } catch (error) {
      console.error('Error fetching products:', error)
      alert('Failed to fetch products')
    }
  }

  useEffect(() => {
    fetchApi()
  }, [])
  // console.log(products)

  let Viewmore = (id) => {
    navigate(`/adminportal/viewcard/${id}`)
  }


  return (
    <>
      <div className="products">
        <div className="heading">Product</div>
        <div className="container">
          {products.map((elem, index) => {
            let { id, name, price, imageUrl,rate,quantity } = elem
            return (
              <><div className="card" key={index}>
                <div className="image"><img src={imageUrl} alt={name} /></div>

                <div className="title"> {name} </div>

                <div className="rating">
                  {[...Array(5)].map((_, i) => (
                    <span key={i}>&#9733;</span>
                  ))}
                </div>
                <div className="quantity">Quantity: {quantity}</div>
                <div className="price">₹ {price}</div>

                <div className="btns">
                  <button className='view' title='view more' onClick={() => { Viewmore(id) }}>View</button>
                  <button className='edit' title='Edit' onClick={() => { navigate(`/adminportal/addproducts/${id}`) }}>Edit</button>

                </div>
              </div>

              </>


            )
          })}

        </div>
      </div>


    </>
  )
}

export default Products
