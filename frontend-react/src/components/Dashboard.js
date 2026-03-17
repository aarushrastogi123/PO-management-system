import React,{useEffect,useState} from "react";
import {getOrders} from "../services/api";

function Dashboard(){

const [orders,setOrders] = useState([])

useEffect(()=>{

loadOrders()

},[])

const loadOrders = async ()=>{

let res = await getOrders()

setOrders(res.data)

}

return(

<div className="container mt-5">

<h3>Purchase Orders</h3>

<table className="table">

<thead>

<tr>
<th>ID</th>
<th>Reference</th>
<th>Total</th>
<th>Status</th>
</tr>

</thead>

<tbody>

{orders.map(o=>(

<tr key={o.id}>

<td>{o.id}</td>
<td>{o.reference_no}</td>
<td>{o.total_amount}</td>
<td>{o.status}</td>

</tr>

))}

</tbody>

</table>

</div>

)

}

export default Dashboard