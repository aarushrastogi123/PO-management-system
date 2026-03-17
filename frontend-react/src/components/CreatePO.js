import React, { useState } from "react";
import { createPO } from "../services/api";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import TableBody from "@mui/material/TableBody";

function CreatePO(){

const [vendor,setVendor] = useState("");
const [items,setItems] = useState([]);

const addRow = () => {

setItems([...items,{
product_name:"",
price:0,
quantity:1,
total:0
}])

}

const updateItem = (index,field,value) => {

let updated = [...items]

updated[index][field] = value

updated[index].total =
updated[index].price * updated[index].quantity

setItems(updated)

}

const submitPO = async () => {

let data = {

reference_no:"PO-"+Date.now(),
vendor_name:vendor,
items:items

}

await createPO(data)

alert("Purchase Order Created")

}

let subtotal =
items.reduce((sum,i)=>sum+i.total,0)

let tax = subtotal*0.05

let total = subtotal+tax

return(

<div style={{maxWidth:"1000px"}}>

<Paper elevation={4} style={{padding:"30px"}}>

<h2>Create Purchase Order</h2>

<TextField
label="Vendor Name"
fullWidth
value={vendor}
onChange={(e)=>setVendor(e.target.value)}
/>

<br/><br/>

<Table>

<TableHead>

<TableRow>

<TableCell>Product Name</TableCell> <TableCell>Price Per Unit</TableCell> <TableCell>Quantity</TableCell> <TableCell>Total Price</TableCell>

</TableRow>

</TableHead>

<TableBody>

{items.map((item,index)=>(

<TableRow key={index}>

<TableCell>

<TextField
value={item.product_name}
onChange={(e)=>updateItem(index,"product_name",e.target.value)}
/>

</TableCell>

<TableCell>

<TextField
type="number"
value={item.price}
onChange={(e)=>updateItem(index,"price",Number(e.target.value))}
/>

</TableCell>

<TableCell>

<TextField
type="number"
value={item.quantity}
onChange={(e)=>updateItem(index,"quantity",Number(e.target.value))}
/>

</TableCell>

<TableCell>

<TextField
value={item.total}
InputProps={{readOnly:true}}
/>

</TableCell>

</TableRow>

))}

</TableBody>

</Table>

<br/>

<Button variant="contained" color="primary" onClick={addRow} sx={{marginRight:2}}>
Add Product
</Button>

<hr/>

<div style={{textAlign:"right"}}>

<h3>Subtotal: {subtotal}</h3>
<h3>Tax (5%): {tax}</h3>
<h2>Total: {total}</h2>

<Button
variant="contained"
color="success"
onClick={submitPO}

>

Submit Purchase Order

</Button>

</div>

</Paper>

</div>

)

}

export default CreatePO
