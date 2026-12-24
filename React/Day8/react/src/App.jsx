
const App = () => {
  const [username,setNameUser]=userState("")
   const [userage,setAgeUser]=userState("")


   const handleChange =(e)=>{
    setNameUser(e.target.vlaue)
   }
   const handleAge =(e)=>{
    setAgeUser(e.target.value)
   }

   const handleClick=()=>{

    const obj ={id:Date.now(),name:setNameUser,age:ageUser}
    const arr =[...showData]
    arr.push(obj)
    setShowData(arr)

    alert("Successfully save")

     setNameUser("")
    setAgeUser("")

   }



  return (<>
   <div> 
    <input type="text" onChange ={handleChange}placeholder="Enter the Name"/>
     <input type="text" onChange ={handleAge} placeholder="Enter the Age"/>
    <button onClick={handleClick}>click to login</button>
   </div>
   <div>
    <table>
      <thead>
        <tr>
          <th>
            Id
          </th>
          <th>User Name</th>
          <th>User Age</th>
        </tr>
      </thead>
      <tbody>
        {showData.map(()=>(

          
        ))}

      </tbody>
    </table>
   </div>

  </>
 
  )
}

export default App