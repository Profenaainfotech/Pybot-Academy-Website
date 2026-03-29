import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// import App from './App';
import reportWebVitals from './reportWebVitals';
// import Navbar from './Js_files/Nav';
//import Fullhomepage from './Js_files/Fullhomepage';
import App from './App';
//import Full_blog from './Js_files/Full_blog';
//import Full_blog1 from './Js_files/Full_blog1';


// import Full_contact from './Js_files/Full_contact';
// import Full_about from './Js_files/Full_about';






const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* <Fullhomepage/> */} 
     {/* <Full_about/> */}
     {/* <Full_contact/> */}
     {/* <Navbar/> */}
     <App/>
     {/* <Full_blog1/> */}
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();


// import React from 'react';
// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import Fullhomepage from "../src/Js_files/Fullhomepage"

// function Index() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Fullhomepage/>} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default Index;
