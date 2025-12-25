const p = document.querySelector("p")
const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
const text = p.innerText

 let iteration = 0

p.addEventListener("mouseenter", () => {
   setInterval(() => {
      const str = text.split("").map((char, index) => {
         if(index < iteration) {
            return char 
         }
         return characters.split("")[Math.floor(Math.random() * characters.length)]
      }).join("")

      p.innerText = str
          iteration = iteration + 0.5
   }, 30)


})