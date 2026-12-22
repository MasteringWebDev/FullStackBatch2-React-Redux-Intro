// Action type constants
export const FETCH_PRODUCTS_LOADING = 'FETCH_PRODUCTS_LOADING'
export const FETCH_PRODUCTS_SUCCESS = 'FETCH_PRODUCTS_SUCCESS'
export const FETCH_PRODUCTS_ERROR = 'FETCH_PRODUCTS_ERROR'

// Action creators: Generate action objects
export const fetchProductsLoading = () => {
  return {
    type: FETCH_PRODUCTS_LOADING
  }
}

export const fetchProductsSuccess = (products) => {
  return {
    type: FETCH_PRODUCTS_SUCCESS,
    payload: products
  }
}

export const fetchProductsError = (error) => {
  return {
    type: FETCH_PRODUCTS_ERROR,
    payload: error
  }
}

/*
  Redux thunk: 
    - A middleware that allows you to return a function instead of an action object.
    - A thunk function is a function tha accepts two arguments: dispatch and getState. This function can be used to dispatch actions asynchronously.
    - Think of it like a special action creator that let's you dispatch other action creators.
*/

export const fetchProducts = () => {
  return async (dispatch) => {
    try {
      dispatch(fetchProductsLoading())
      const response = await fetch('https://dummyjson.com/products')
      const data = await response.json()
      dispatch(fetchProductsSuccess(data.products))
    } catch (error) {
      dispatch(fetchProductsError(error.message))
    }
  }
}