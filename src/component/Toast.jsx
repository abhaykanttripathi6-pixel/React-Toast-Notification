import React, { useRef, useState } from 'react'
import { RxCross2 } from "react-icons/rx"

const Toast = () => {

    const [Toastslist, setToastsList] = useState([]);
    const timerRef = useRef({});
    console.log(timerRef);
    


     const handleRemove=(currToastID)=>{
        clearTimeout(timerRef.current[currToastID]);
        delete timerRef.current[currToastID];
        setToastsList(prev=>prev.filter(({id})=> currToastID!==id));
     }
    
    const handleAdd = (msg, type) => {
        let id = new Date().getTime();
        // let newList = [...Toastslist, {id, msg, type }];
        setToastsList(prev=>[...prev,{id,msg,type}]);
        timerRef.current[id]=setTimeout(() =>handleRemove(id),3000);
    }

   

    return (
        <div className='toast-container'>

            <div className="toasts">
            {
                Toastslist.map(({id,msg,type}) => {
                
                    return <div key={id} className="toast">
                        <div className={type}>{msg}<span onClick={()=>handleRemove(id)}><RxCross2 /></span></div>
                    </div>
                })
            }
            </div>

            <div className="btn">
                <button onClick={() => handleAdd('Success', 'success')}>Success Toast</button>
                <button onClick={() => handleAdd('Info', 'info')}>Info Toast</button>
                <button onClick={() => handleAdd('Warning ', 'warning ')}>Warning Toast</button>
                <button onClick={() => handleAdd('Error', 'error')}>Error Toast</button>
            </div>
        </div>
    )
}

export default Toast
