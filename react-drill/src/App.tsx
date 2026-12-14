      type Student = {
     name: string
     role: string
     skills: string[]
   }

   const student: Student = {
     name: "krunal rohit",
     role: "FullStack Student",
     skills: ["HTML", "CSS", "JavaScript"],
   };
   
  
   
function App() {
  return (
    <div>
      <h1>Student Information</h1>

      <h2>{student.name}</h2>

      <p>Role: {student.role}</p>

      <h3>My Skills:</h3>

      <ul>
        {student.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;

