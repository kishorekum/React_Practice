const initialState = {
    count:0
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function newCounterReducer(state=initialState, action: any){
    switch (action.type) {
        case 'DECREASE':
            return {...state, count:state.count - 1}  
        default:
            return state;
    }
  
};

