function customRender (reactElement ,container)
const domElement=document.createElement(reactElement.type)
domElement.innerHTML=reactElement.childrendomElement.setAttribute('href',reactElement.props.target)

const reactelement={
   type:'a',
   props:{
    'https://google.com',
    target:'_blanl'
   },
   children:'Click me to visit google'
}

const mainContainer=document.querySelector("#root")
