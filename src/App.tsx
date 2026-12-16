import Input from "./Components/Input.tsx"


const App = () => {
  return (
    <>

    <div className="container">
     <main>
     
     <Input id="name" placeholder="Enter your name" label="Your name" type="text"/>

     <Input id="age" placeholder="Select age" label="Age" type="number" />
     
     </main>
     </div>
     </>
  )
}

export default App