/* global self */
// Shared entry dependency: initialize before modules that do work at import
// time. Android TV 12 can still ship with Chromium 91. Only JSON snapshots
// are cloned by the TV transport. Leave native implementations intact.
function fallback(target, name, value) {
  if(!(name in target))Object.defineProperty(target,name,{value,configurable:true,writable:true})
}
fallback(Object,'hasOwn',(o,k)=>Object.prototype.hasOwnProperty.call(o,k))
fallback(self,'structuredClone',value=>value===undefined?undefined:JSON.parse(JSON.stringify(value)))
function at(index) {
  const pos=Math.trunc(Number(index))||0
  return this[pos<0?this.length+pos:pos]
}
fallback(Array.prototype,'at',at)
fallback(String.prototype,'at',at)
fallback(Array.prototype,'toSorted',function(compare){return Array.from(this).sort(compare)})
fallback(Array.prototype,'toReversed',function(){return Array.from(this).reverse()})
fallback(Array.prototype,'findLastIndex',function(test,ctx){
  for(let i=this.length-1;i>=0;i--)if(test.call(ctx,this[i],i,this))return i
  return -1
})
fallback(Array.prototype,'findLast',function(test,ctx){
  const i=this.findLastIndex(test,ctx)
  return i<0?undefined:this[i]
})
if(self.AbortSignal && self.AbortController){
  fallback(self.AbortSignal,'timeout',ms=>{
    const ctrl=new self.AbortController()
    self.setTimeout(()=>ctrl.abort(),ms)
    return ctrl.signal
  })
}
