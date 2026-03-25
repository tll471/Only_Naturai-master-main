// import data from '../../idk.json';
// import './Questions.css';

// export function Questions() {
// return (
//     <div className="DSA">
//       <h1 className='dadsa'>Питання</h1>
//       {data.questions.map((question) => (
//         <h2 className='asd'>{question.text}</h2>
//       ))}
//       {data.answers.map((answer) => (
//           <h2 className='asd'>{answer.options.text}</h2>
//       ))}
//     </div>
//   );
// }

// import data from '../../idk.json';
// import './Questions.css';

// export function Questions() {
//   return (
//     <div className="DSA">
//       <h1 className="dadsa">Питання</h1>

//       {data.questions.map((question) => {

//         const answer = data.answers.find(
//           (a) => a.question_id === question.id
//         );

//         return (
//           <div key={question.id}>
//             <h2 className="asd">{question.text}</h2>

//             {answer.options.map((option) => (
//               <p key={option.id}>{option.text}</p>
//             ))}

//           </div>
//         );
//       })}
//     </div>
//   );
// }