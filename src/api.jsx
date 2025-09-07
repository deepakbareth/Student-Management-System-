import { useEffect, useState } from "react"

function ApiFetching(){
const [datas,setdatas]=useState([])
const [inputVal,setInputVal]=useState("")
const [searchedData,setSearchedData]=useState([])


    useEffect(()=>{
let responce=fetch("https://dummy-json.mock.beeceptor.com/todos")
responce.then((res)=>res.json())
.then((data)=>{
     console.log(data)
  setdatas(data)
    console.log(datas)
    
   

})   
    },[])

    useEffect(()=>{
 setSearchedData(datas)
    },[datas])


   

 function btnfunc() {
    let filtdata=  datas.filter((item) =>
    item.userId?.toString().includes(inputVal)
  );
 setSearchedData(filtdata) 
}

return(
    <>
    <h1>Api component</h1>

    <h3>details</h3>
<input type="text" placeholder="Search UserId"  onChange={(e)=>setInputVal(e.target.value)}/>
<button onClick={()=>btnfunc()}>click</button>
    {
        searchedData.map((item,idx)=>(
            <div key={idx}>Title = {item.title} </div>
        ))
    }
    </>
)
}

export default  ApiFetching