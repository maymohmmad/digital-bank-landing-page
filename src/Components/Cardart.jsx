import "./Cardart.css"

function Cardart({picter,auther,title,prgrah}){
    return(
    <div>     
   <div className="card">
      <img src={picter} className="artpictcher"></img>

    <p>{auther}</p>
    <h3 className="title">{title}</h3>
    <p>{prgrah}</p>
   </div>
     </div>
    )}
    export default Cardart