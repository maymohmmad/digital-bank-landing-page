import './Maincontenit.css';
import background from "../assets/bg-intro-desktop.svg";
import mobile from "../assets/image-mockups.png";
import backgroundmob from "../assets/bg-intro-mobile.svg";


function Maincontenit(){
    return(
        
            <div className='contianermain'>

 
             <div className='leftside'>
               <h1>Next generation<br/>digital banking</h1>
                <p className='paragmain'>Take your financial life online. Your Digitalbank<br/>
                account will be a one-stop-shop for spending,saing,<br/>
                budgeting,investing,and much more.</p>
                 <button>Request Invite</button>
             </div>              
          


             


      <div className="hero-image">
        <img src={background} className="bg-shape" />
        <img src={mobile} className="phones" />
        <img src={backgroundmob} alt="mockups" className='mobilebg'/>
      </div>

    
          </div>
       
                    
          


              
         
    )
}
export default Maincontenit;


/*

 <div className='rightside'>
                <img src={background} alt="bg" className='background' />
                  <img src={backgroundmob} alt="bg" className='backgroundmobile' />

                <img src={mobile} alt="mockups" className='mobile'/>
              </div>



 /**   <div className='leftside'>
               <h1>Next generation<br/>digital banking</h1>
                <p>Take your financial life online. Your Digitalbank<br/>
                account will be a one-stop-shop for spending,saing,<br/>
                budgeting,investing,and much more.</p>
                 <button>Request Invite</button>
             </div>
*/