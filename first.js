const quotes = [
   
    "Believe you can and you're halfway there. – Theodore Roosevelt",
    "Do what you can, with what you have, where you are. – Theodore Roosevelt",
    
    "Dream big and dare to fail. – Norman Vaughan",
    "Happiness depends upon ourselves. – Aristotle",
    "The best way to predict the future is to create it. – Peter Drucker",
    "Act as if what you do makes a difference. It does. – William James",
    "You are never too old to set another goal or to dream a new dream. – C.S. Lewis",
    "Everything you’ve ever wanted is on the other side of fear. – George Addair",
    "An unexamined life is not worth living. – Socrates",
   
    "It is not length of life, but depth of life. – Ralph Waldo Emerson",
    "Knowing yourself is the beginning of all wisdom. – Aristotle",
    "The only true wisdom is in knowing you know nothing. – Socrates",
    "I have not failed. I've just found 10,000 ways that won't work. – Thomas Edison",
    "If at first you don’t succeed, then skydiving definitely isn’t for you. – Steven Wright",
    "The road to success is dotted with many tempting parking spaces. – Will Rogers",
    "I can resist everything except temptation. – Oscar Wilde",
    "Behind every great man, there is a woman rolling her eyes. – Jim Carrey",
    "A real friend is one who walks in when the rest of the world walks out. – Walter Winchell",
    "Love all, trust a few, do wrong to none. – William Shakespeare",
    "To love and be loved is to feel the sun from both sides. – David Viscott",
   
  ];
  


// setInterval(change,3000)

const button=document.querySelector('button')
button.addEventListener('click',()=>{
  const text = document.getElementById("first")
const index=Math.floor(Math.random()*quotes.length)
text.textContent=quotes[index]
})

// proprty of operaton on button
// click,dbclick,mouseover,mouseclick,mousemove


// ************keyword events*****************

// document.addEventListener('keydown',()=>{
//  const text = document.getElementById("first")
//  const index=Math.floor(Math.random()*quotes.length)
//  text.textContent=quotes[index]
//  })
 


// document.addEventListener('keyup',()=>{
//   const text = document.getElementById("first")
//   const index=Math.floor(Math.random()*quotes.length)
//   text.textContent=quotes[index]
//   })
  

// const button=document.querySelector('button')
// button.addEventListener('click',(event)=>{

// console.log(event.key)
// console.log(event.target)
// console.log(event.clientX)
// console.log(event.clientY)

// const text = document.getElementById("first")
// const index=Math.floor(Math.random()*quotes.length)
// text.textContent=quotes[index]
// })



// const button=document.querySelector('button')
//  button.addEventListener('keydown',(event)=>{

//   if(event.key==="Enter"){
//   const text = document.getElementById("first")
// const index=Math.floor(Math.random()*quotes.length)
// text.textContent=quotes[index]
//   }

//   console.log(event.target)
// })
