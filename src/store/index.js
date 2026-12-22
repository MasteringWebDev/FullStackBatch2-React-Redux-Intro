import { createStore, combineReducers, applyMiddleware } from 'redux';
import { thunk } from 'redux-thunk'
import { composeWithDevTools } from '@redux-devtools/extension';

import countReducer from './reducers/count'
import userReducer from './reducers/user'
import productsReducer from './reducers/products'

const rootReducer = combineReducers({
  countReducer,
  userReducer,
  productsReducer
})

const store = createStore(rootReducer, composeWithDevTools(applyMiddleware(thunk)))

export default store