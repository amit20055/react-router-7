import { Suspense, useState, lazy } from "react";

// import User82 from "./user82";
const User82=lazy(()=>import('./user82'));

function Main82() {
  const [load, setLoad] = useState(false);
  return (
    <div>
      <h1>Lazy Loading</h1>
      <button onClick={() => setLoad(true)}>Load User</button>
      {
                load? <Suspense fallback={<h3>Loading...</h3>}> <User82/></Suspense>:null
            }

   
    </div>
  );
}
export default Main82;
