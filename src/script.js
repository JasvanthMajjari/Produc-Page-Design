let productImg = document.getElementById("product-img");
let btn = document.getElementsByClassName("btn");

btn[0].onclick = function(){
      productImg.src = "../public/Images/p1.png";

      for(bt of btn){
            bt.classList.remove("active");
      }
      this.classList.add("active");
}

btn[1].onclick = function(){
      productImg.src = "../public/Images/p2.png";

      for(bt of btn){
            bt.classList.remove("active");  /* Which is used for inactive the circle in main page */
      }
      this.classList.add("active");/* whici is used for active the cirlce */
}

btn[2].onclick = function(){
      productImg.src = "../public/Images/p3.png";

      for(bt of btn){
            bt.classList.remove("active");
      }
      this.classList.add("active");
}