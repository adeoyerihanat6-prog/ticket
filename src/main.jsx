
import { BrowserRouter } from 'react-router-dom'
import ReactDOM from "react-dom/client";

import './App.css'
import App from './App.jsx'
import MyContext from './MyContext.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
 <MyContext>
<BrowserRouter basename="/ticket">
    <App />
    </BrowserRouter>
 </MyContext>
    
    
 
)
