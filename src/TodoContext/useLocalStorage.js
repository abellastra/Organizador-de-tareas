import React from "react";

function useLocalStorage(itemName,initialValue){
    const [item,setItem]=React.useState(initialValue);
    const [loanding, setLoanding] =React.useState(true);
    const [error, setError] = React.useState(false);

  React.useEffect(()=>{
      setTimeout(()=>{
        try{
            const localStorageItem = localStorage.getItem(itemName);
             let parsedItem;  
        
            if(!localStorageItem){
              localStorage.setItem(itemName,
              JSON.stringify(initialValue));
              parsedItem = initialValue;
            }else{
               parsedItem = JSON.parse(localStorageItem);
               setLoanding(false);
               setItem(parsedItem);
        
             }
           }catch(error){
            setLoanding(false);
            setError(true)
           }
      },4000)
     },[]);
       const saveItem = (newTodos)=>{
       localStorage.setItem(itemName,JSON.stringify(newTodos))
       setItem(newTodos)
       }
      return  { item,
              saveItem,
              loanding,
              error,
             }
}
export{useLocalStorage}