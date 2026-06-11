import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ReactDom from 'react-dom/client'

import App from './App.jsx'
import {Auth0Provider} from '@auth0/auth0-react'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>

<Auth0Provider
     domain="dev-7a0t2pbhktwyet20.au.auth0.com"
      clientId="sj0MXmUlDhmqo75qPtWgRM78klKT8Dlx"
      authorizationParams={{ redirect_uri: window.location.origin }}
      >
    <App />
    </Auth0Provider>
  </StrictMode>,
);
