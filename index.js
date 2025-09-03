const randomNum = function (){
    const Hex = '0123456789ABCDEF'

    let color = "#"
    for (let i = 0 ; i<6;i++){
        color += Hex[Math.floor(Math.random() *16 )]
    }
    return color
}
const h1 = document.querySelector('h1')
const start =  document.querySelector('.start')
const stop =  document.querySelector('.stop')
const body = document.querySelector('body')

start.addEventListener('click', function(){
    
   let stopInterval= setInterval(function(){
         h1.style.color = randomNum()
    },500)


stop.addEventListener('click' , ()=>{
    clearInterval(stopInterval)
    stopInterval = null;
})

})