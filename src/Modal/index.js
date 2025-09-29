import React from "react";
import ReactDOM from 'react-dom';
function Modal({children}){
    return ReactDOM.createPortal(
        <div className="modal">
            {children}
        </div>,
        document.getElementById('root2')
    )
}
export{Modal}
