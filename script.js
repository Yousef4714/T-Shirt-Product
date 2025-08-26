let pimg = document.getElementById("pimg");
let btn = document.getElementsByClassName("btn");
// let = document.getElementById("");

btn[0].onclick = function(){
    pimg.src = "image1.png"
for(bt of btn){
  bt.classList.remove('a')  
}
this.classList.add("a")
}
btn[1].onclick = function(){
    pimg.src = "image2.png"
    for(bt of btn){
  bt.classList.remove('a')  
}
this.classList.add("a")
}
btn[2].onclick = function(){
    pimg.src = "image3.png"
    for(bt of btn){
  bt.classList.remove('a')  
}
this.classList.add("a")
}