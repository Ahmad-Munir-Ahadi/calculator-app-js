const key = document.querySelectorAll('.key')
const input = document.querySelector('.stage')
const clear = document.querySelector('.clear')
const equal = document.querySelector('.equal')

key.forEach(elem => {
    elem.addEventListener('click' , ()=>{ 
     input.value += elem.value;
    })
});
input

clear.addEventListener('click' , ()=>{
    input.value = ''
})

equal.addEventListener('click' , ()=>{
    input.value = eval(input.value)
})

