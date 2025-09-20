import React from 'react';
import logo from './logo.svg';
import './App.css';
function App() {
  const [rgb,setRgb]=React.useState(false)
  const [random,setRandom]=React.useState()
  function handl() {
    if(rgb==false) {
      const randomColor=[]
      for(let i=0;i<6;i++) {
        const num=Math.floor(Math.random() * 6)
        const arr=["A","B","C","D","E","F"]
        const letter=Math.floor(Math.random() * arr.length)
        const randomLetter=arr[letter];
        const newarr=[num,randomLetter]
        randomColor.push(newarr[Math.floor(Math.random() * 2)])
      }
      const color=randomColor.join("")
      setRandom(color)
    } else {
      console.log("enter")
      const randomColor=[];
      for(let i=0;i<3;i++) {
        const first=Math.floor(Math.random() * 255);
        randomColor.push(first)
      }
      const color=randomColor.join(",")
      setRandom(color)
    }
  }
  const style={
    backgroundColor:rgb==true?"rgb("+random+")":"#"+random
  }
  function handlRgb() {
    setRgb(!rgb)
    handl()
  }
  const text= rgb?"#"+random:"rgb("+random+")"
  console.log(random)
  console.log(rgb)
  return (
    <div className="App" style={style}>
        <button onClick={handl}>
          generate random color
        </button>
        <button>
          create hex 
        </button>
        <button onClick={handlRgb}>
          create rgb
        </button>
        <h1>{text}</h1>
    </div>
  );
}

export default App;
