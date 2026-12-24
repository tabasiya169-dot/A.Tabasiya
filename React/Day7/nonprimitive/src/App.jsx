
const App = () => {
  const student=[
    {
      name:"Tabasiya",
    age:21,
    course:"Full stack",
    city:"Chennai"},
    {
      name:"Sameera",
      age:16,
      course:"Java",
      city:"chennai"
    },
    {
      name:"Ruhina",
      age:20,
      course:"Python",
      city:"madurai"
    },
     {
      name:"Fousiya",
      age:30,
      course:"Python",
      city:"madurai"
    },
    {
      name:"Fousiya",
      age:30,
      course:"Python",
      city:"madurai"
    },
    {
      name:"Fousiya",
      age:30,
      course:"Python",
      city:"madurai"
    },
     {
      name:"Fousiya",
      age:30,
      course:"Python",
      city:"madurai"
    },
     {
      name:"Fousiya",
      age:30,
      course:"Python",
      city:"madurai"
    },
     {
      name:"Fousiya",
      age:30,
      course:"Python",
      city:"madurai"
    },
     {
      name:"Fousiya",
      age:30,
      course:"Python",
      city:"madurai"
    }
    
];

  return (<>
  <div className="bg-red-400 flex justify-between items-align p-3 gap-3 h-150 flex-wrap">
  {student.map((e,i)=>(
    <div key={i} className="bg-blue-400 p-3 w-50 h-50 rounded-lg shadow-md border m-2 ">
     <p>{e.name}</p>
     <p>{e.age}</p>
     <p>{e.course}</p>
     <p>{e.city}</p>
      
     <button className="bg-black text-white p-1">click course</button>


     </div>

    
  ))}
  </div>
  
  </>
  );
};

export default App;