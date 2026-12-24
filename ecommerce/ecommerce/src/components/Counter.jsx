import React from 'react'
// import { increment, decrement } from '../slices/counterSlice'
import { useSelector, useDispatch } from 'react-redux'

const Counter = () => {
    const value = useSelector((state)=> state.counter.value);
    const dispatch = useDispatch()
    
    return (
        <div>
             <span>{value}</span>
             <button onClick={()=> dispatch(increment())}>+</button>
             <button onClick={()=> dispatch(decrement())}>-</button>
        </div>
    )
}
export default Counter