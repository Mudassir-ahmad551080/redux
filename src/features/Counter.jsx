import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement } from './counterSlice'

export default function Counter(){
  const count = useSelector(state => state.counter.value)
  const dispatch = useDispatch()
  return (
    <div className="space-x-2">
      <div className="text-xl mb-4">Count: {count}</div>
      <button className="px-3 py-1 bg-blue-500 text-white rounded" onClick={() => dispatch(increment())}>+</button>
      <button className="px-3 py-1 bg-red-500 text-white rounded" onClick={() => dispatch(decrement())}>-</button>
    </div>
  )
}
