
// export function Card(props) {
//   console.log(props);
//   return (
//     <div className="card">
//       <h2>{props.name}</h2>
//       <p>ID:{props.id}</p>
//       <p>Course:{props.course}</p>
//     </div>
//   );
// }

// export function Data(props){
//     return(
//         <div>
//             <h4>{props.name}</h4>
//             <p>{props.age}</p>
//         </div>
//     )
// }
// 
export function Card(props) {
  return (
    <div className="card">
      <h2>{props.name}</h2>
      <p>{props.course}</p>
    </div>
  );
}