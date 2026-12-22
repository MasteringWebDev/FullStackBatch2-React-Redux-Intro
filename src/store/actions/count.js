// Action type constants
export const INCREMENT = 'INCREMENT'
export const DECREMENT = 'DECREMENT'
export const RESET = 'RESET'

// Action creators: Generate action objects
export const increment = (number) => {
  return {
    type: INCREMENT,
    payload: number || 1
  }
}

export const decrement = (number) => {
  return {
    type: DECREMENT,
    payload: number || 1
  }
}