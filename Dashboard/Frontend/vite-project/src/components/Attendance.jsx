import {useEffect,useState} from "react";
import API from "../api";


function Attendance(){

const [data,setData]=useState([]);

useEffect(()=>{

loadAttendance();

},[]);


const loadAttendance=async()=>{

const res=await API.get("/attendance");

setData(res.data);

}


const markAttendance=async(id,status)=>{

await API.post("/attendance",{
 userId:id,
 status
});

alert("Attendance marked");

}


return(
<div>

<h2>Attendance</h2>

<table>

<thead>
<tr>
<th>Name</th>
<th>Status</th>
</tr>
</thead>


<tbody>

{
data.map((item)=>(
<tr key={item.id}>

<td>{item.name}</td>

<td>

<button onClick={()=>markAttendance(item.id,"Present")}>
Present
</button>

<button onClick={()=>markAttendance(item.id,"Absent")}>
Absent
</button>

</td>

</tr>
))
}

</tbody>

</table>

</div>
)

}

export default Attendance;