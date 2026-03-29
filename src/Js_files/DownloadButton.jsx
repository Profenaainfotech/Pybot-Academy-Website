import { useNavigate } from "react-router-dom";
import "../Css_files/DownloadButton.css";

function DownloadButton() {
    const navigate = useNavigate();
    const handleClick = ()=>{
        navigate("/login");
    }
  return (
   <button className="download-btn" onClick={handleClick}>
      Download Certificate 👇
    </button>
    
  );
}

export default DownloadButton;