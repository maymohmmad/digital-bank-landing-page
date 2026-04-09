import logolight from "../assets/logo-light.svg"
import facebook from "../assets/icon-facebook.svg"
import youtube from "../assets/icon-youtube.svg"
import twitter from "../assets/icon-twitter.svg"
import instagram from "../assets/icon-instagram.svg"
import './Footer.css'
function Footer(){
    return(
<div className="footer"> 
    <div className="contect">
<img src={logolight} alt="" />
<ul>
    <li><img src={facebook} alt="" />
</li>
    <li><img src={youtube} alt="" />
</li>
    <li><img src={twitter} alt="" />
</li>
    <li><img src={instagram} alt="" />
</li>
</ul>
   </div>


 <div className="nav">
    <ul > 
        <li>About Us</li>
         <li>Contact</li>
          <li>Blog</li>
    </ul>
 </div>

  <div className="nav">
    <ul> 
        <li>Careers</li>
         <li>Support</li>
          <li>Privacy Pollcy</li>
    </ul>
 </div>


  <div className="btnall">
     <button>Request Invite</button>
     <p>@Digitalbank.AllRights Reserved</p>
  </div>

</div>
         
        )}
    export default Footer