import React, { useReducer } from 'react'
import{Button} from '@/components/ui/button'
const reducer = (state,action) => {
    switch(action.type){
        case "INCREMENT":
            return {...state, count: state.count + 1};
        case "DECREMENT":
            return {...state, count: state.count - 1};
        case "RESET":
            return {...state, count: 0};
        default:
            return state;
    }
}
const Reducer = () => {
    const [state,dispatch] = useReducer(reducer,{count : 0});
  return (
    <div>
        <h1>count : {state.count}</h1>
        <Button  variant = " destructive" onClick= {()=>dispatch({type:"INCREMENT"})}>+</Button>
        <Button onClick= {()=>dispatch({type:"RESET"})}>Reset</Button>
     <Button onClick= {()=>dispatch({type:"DECREMENT"})}>-</Button>
        
    </div>
  )
}
export default Reducer