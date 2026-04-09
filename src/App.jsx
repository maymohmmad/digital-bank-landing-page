import Digitalbank from './Components/Digitalbank'
import Header from './Components/Header'
import Articles from './Components/Articles'
import Footer from './Components/Footer'
import Maincontenit from './Components/Maincontenit'
import './App.css'

function App() {


  return (
    <div className='marcon'>
   <Header className="Header" />
<Maincontenit className="Maincontenit"/>
   <Digitalbank/>
   <Articles/>
   <Footer/>
  
    </div>
  )
}

export default App
