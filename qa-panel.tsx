import {createRoot} from 'react-dom/client'
import {TransferPhone} from './src/pages/admin/TransferPhone'
import {computeTotals} from './src/lib/totals'
window.mountPanel=props=>createRoot(document.body.appendChild(document.createElement('main'))).render(<TransferPhone {...props} />)
window.total=([team,rows])=>computeTotals({settings:{},rounds:[{mechanic:'four_pics',settings:{},questions:[{id:'q1',answer:{mode:'free_text'}}]}]},[team],rows).get(team.id)
