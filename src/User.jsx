// import React from "react";

// function User(odam) {
//   console.log(odam);

//   return (
//     <div>
//       <h1 className="">{odam.name}</h1>
//       <h1 className="">{odam.age}</h1>
//       <h1 className="">{odam.jobs}</h1>
//       <h1 className="">{odam.surname}</h1>
//     </div>
//   );
// }

// export default User;

import React from "react";

function User({ name, age, jobs, surname, color }) {
  return (
    <div>
      <h1 style={(color = { color })} className="">
        {[name, age, jobs, surname]}
      </h1>
      {/* <h1 className="">{age}</h1>
      <h1 className="">{jobs}</h1>
      <h1 className="">{surname}</h1> */}
    </div>
  );
}

export default User;
