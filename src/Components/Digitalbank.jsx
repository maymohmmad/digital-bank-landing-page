import "./Digitalbank.css"
import online from "../assets/icon-online.svg"
import budgeting from "../assets/icon-budgeting.svg"
import onhoarding from "../assets/icon-onboarding.svg"
import api from "../assets/icon-api.svg"
import Cardart from "./Cardart"

const cardsDate = [
  {
     picter:online,
      title:"Online Banking",
      prgrah:"Our modern web and mobile  application allow you to keep track of your finances wherever you are in the world."
  },
   {
     picter:budgeting,
      title:"Simple Budgeting",
      prgrah:"See exactly where your money goes each month.Receive notification when you're close to hitting your limits.",
  },
   {
     picter:onhoarding,
      title:"Fast Onboarding",
      prgrah:"We don't do branches.Open your account in minutes online and start taking control of your financesright away."
  },
   {
     picter:api,
      title:"Open API",
      prgrah:"Manage your savings, investments,pension,and much more from one account.Tacking your money has never been easire."
  }
];
function Digitalbank(){
    return(
    <div className='contianerDigital'>  
    <div className="mar">   
    <h2>Why choose Digitalbank?</h2>
    <p className="prgrah">We leverage open banking to turn your bank account into your financial hub.<br/>
    control your finances like never beford.</p>

  <div className="contiaercard">  
  {
    cardsDate.map((card , index)=> (<Cardart key={index}{...card}/>

    ))
  }
     </div>
    </div>
     </div>
    )}
    export default Digitalbank;

   