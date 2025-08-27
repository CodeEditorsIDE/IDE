export const toggleclass=(el,classname)=>{
    let elm=document.querySelector(el);
    elm.classList.toggle(classname)
}

export const removeclass=(el,classname)=>{
    let elm=document.querySelector(el);
    elm.classList.remove(classname)
}