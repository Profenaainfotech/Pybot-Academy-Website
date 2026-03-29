import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ScrollToTop from './Js_files/Scrolltop'; 

import Fullhomepage from "./Js_files/Fullhomepage";
import Full_about from "./Js_files/Full_about";
import Full_contact from './Js_files/Full_contact';
import Full_datascience from './Js_files/full_datascience';
import Fullpage_Ai from './Js_files/Fullpage_Ai';
import Full_machine from './Js_files/Full_machine';
import Fulladata_Anal from './Js_files/Fulladata_Anal';
import Full_dataintern from './Js_files/Full_dataintern';
import Full_AI_Intern from './Js_files/Full_AI_Intern';
import Full_mlintern from './Js_files/Full_mlintern';
import Full_summerintern from './Js_files/Full_summerintern';
import Full_collegeintern from './Js_files/Full_collegeintern';
import Full_gallery from './Js_files/Full_gallery';
import Full_Mou from './Js_files/Full_Mou';
import Full_Mock from './Js_files/Full_Mock';
import Full_placement from './Js_files/Full_placement';
import Full_verification from './Js_files/Full_verification';
import Full_blog from './Js_files/Full_blog';
import SuccessStats from './Js_files/Sucess';
import DataInternship3 from './Js_files/data_intern3';
import FAQ from './Js_files/Faq';
import Full_blog1 from './Js_files/Full_blog1';
import Blog_sub1 from './Js_files/blog_sub1';
import Blog_sub2 from './Js_files/blog_sub2';
import Blog_sub3 from './Js_files/blog_sub3';
import Blog_sub4 from './Js_files/blog_sub4';
import Blog_sub5 from './Js_files/blog_sub5';
import Blog_sub6 from './Js_files/blog_sub6';
import Login from './Js_files/Login';
import DownloadButton from './Js_files/DownloadButton';
import Register from './Js_files/Register';
import AdminDashboard from './Js_files/AdminDashboard';
import UserDashboard from './Js_files/UserDashboard';


function App() {
  return (
    <BrowserRouter>
      <ScrollToTop /> 
      <Routes>
        <Route path="/" element={<Fullhomepage />} />
        <Route path="/about" element={<Full_about />} />
        <Route path="/contact" element={<Full_contact />} />
        <Route path="/datascience" element={<Full_datascience />} />
        <Route path="/Ai" element={<Fullpage_Ai />} />
        <Route path="/ML" element={<Full_machine />} />
        <Route path="/Data_anal" element={<Fulladata_Anal />} />
        <Route path="/Data_intern" element={<Full_dataintern />} />
        <Route path="/AI_intern" element={<Full_AI_Intern />} />
        <Route path="/ML_intern" element={<Full_mlintern />} />
        
        <Route path="/summer_intern" element={<Full_summerintern />} />
        <Route path="/college_intern" element={<Full_collegeintern />} />
        <Route path="/gallery" element={<Full_gallery />} />
        <Route path="/mou" element={<Full_Mou />} />
        <Route path="/mock" element={<Full_Mock />} />
        <Route path="/placement" element={<Full_placement />} />
        <Route path="/verification" element={<Full_verification />} />
        <Route path="/blog" element={<Full_blog1 />} />
        <Route path="/success" element={<SuccessStats/>} />
        <Route path="/datainternship3" element={<DataInternship3/>} />
        <Route path="/Faq" element={<FAQ/>}/>
        <Route path="/blog_sub1" element={<Blog_sub1/>}/>
        <Route path="/blog_sub2" element={<Blog_sub2/>}/>
        <Route path="/blog_sub3" element={<Blog_sub3/>}/>
        <Route path="/blog_sub4" element={<Blog_sub4/>}/>
        <Route path="/blog_sub5" element={<Blog_sub5/>}/>
        <Route path="/blog_sub6" element={<Blog_sub6/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/downloadcert" element={<DownloadButton/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/admin" element={<AdminDashboard/>}/>
        <Route path="/user" element={<UserDashboard/>}/>
  
      </Routes>
    </BrowserRouter>
  );
}

export default App;
