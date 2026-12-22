import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../store/actions/products'

function Products() {
  const loading = useSelector(store => store.productsReducer.loading)
  const products = useSelector(store => store.productsReducer.products)
  const error = useSelector(store => store.productsReducer.error)
  const dispatch = useDispatch()
  
  useEffect(() => {
    dispatch(fetchProducts())
  }, [])
  
  return (
    <>
      <div>Products</div>
      {loading && <p>Loading...</p>}
      {error && <p className='text-danger'>{error}</p>}
      <ul>
        {products.map(product => (
          <li key={product.id}>{product.title}</li>
        ))}
      </ul>
    </>
  )
}

export default Products