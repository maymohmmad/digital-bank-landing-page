import Cardart from "./Cardart"
import currency from "../assets/image-currency.jpg"
import restaurant from "../assets/image-restaurant.jpg"
import plane from "../assets/image-plane.jpg"
import confrtti from "../assets/image-confetti.jpg"
import './Articles.css'

const cardate = [
    {
         picter:currency,
      auther:"By ctairo Robinson",
          title:"Receive money in ancurrency with no fees",
          prgrah:"The world is getting smaller and we're becoming more mobile.so why should you be forced to only receive money in a single ..."
    },{
        picter:restaurant,
      auther:"By Witson Hutton",
          title:"Treat yourself without worrying about money",
          prgrah:"Our simple budgting feature allows you to separate out your spending and set realistic limits each month.That means you..." 
    },
    {
            picter:plane,
      auther:"By Witson Hutton",
          title:"Take your Digitalbank card wherever you go",
          prgrah:"We want you to enjoy your travels. This is why we don't charge any fees on purchases while you're abroad.We'll even ..."
    },
    {
          picter:confrtti,
      auther:"By Claire Robinson",
          title:"Our invite-only Beta accounts are now live!",
          prgrah:"After a lot hard work by the whole team, we're excited to launch our closed beta.Its easy to request an invite through ..."  
    }
];

function Articles(){
    return(
<div className='contianerart'>
    <h2>Latest Articles</h2>
    <div className="artcard">
        {
           cardate.map((card , index)=> (<Cardart key={index}{...card}/>))
        }
     
   </div>
</div>
         )}
    export default Articles;



    /*
 <Cardart
      picter={currency}
      auther="By ctairo Robinson"
          title="Receive money in any
          currency with no fees"
          prgrah="The world is getting smaller and
          we're becoming more mobile.so why
          should you be forced to only receive
          money in a single ..."/>
                 <Cardart
      picter={restaurant}
      auther="By Witson Hutton"
          title="Treat yourself without worrying about money"
          prgrah="Our simple budgting feature allows you to separate
          out your spending and set realistic limits each month.
          That means you..."/>
      <Cardart
      picter={plane}
      auther="By Witson Hutton"
          title="Take your Digitalbank card wherever you go"
          prgrah="We want you to enjoy your travels. This is why we don't
          charge any fees on purchases while you're abroad.We'll even ..."/>
      <Cardart
      picter={confrtti}
      auther="By Claire Robinson"
          title="Our invite-only Beta accounts are now live!"
          prgrah="After a lot hard work by the whole team, we're
          excited to launch our closed beta.Its easy to request an invite through ..."/>

    */