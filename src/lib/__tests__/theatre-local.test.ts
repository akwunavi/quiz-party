import {describe,it,expect,vi} from 'vitest'
import {mediaUrl} from '../media'
vi.mock('../transport/mode',()=>({isLocalMode:()=>true}))
describe('локальная предзагрузка трека',()=>{
 it('повторное разрешение адреса сохраняет путь и его кодировку',()=>{
   const address=mediaUrl('book/трек 1.mp3')
   expect(address).toBe('/api/media/book/%D1%82%D1%80%D0%B5%D0%BA%201.mp3')
   expect(mediaUrl(address)).toBe(address)
 })
})
