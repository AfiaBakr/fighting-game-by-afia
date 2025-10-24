
 
    var char1 = document.getElementById("fighter-1")
    var char2 = document.getElementById("fighter-2")
    left =0

    function animateChar(){
      console.log(event.keyCode);
      
      //fighter1
      if(event.keyCode===68){
        left =left+10;
        char1.style.left = left +"px";
        char1.src = "image/am-walk.gif";
        char1.style.transform ="scalex(1)";
         setTimeout(()=>{
          char1.src = "image/1-amanohyo.gif";
          
        },1000)
         
      }
      if(event.keyCode===65){
        left =left-10
        char1.style.left = left +"px";
        char1.src = "image/am-walk.gif";
        char1.style.transform ="scalex(-1)";
        setTimeout(()=>{
          char1.src = "image/1-amanohyo.gif";
          char1.style.transform ="scalex(1)"
        },1000)
      }
      if(event.keyCode===83){
        char1.src = "image/am-sakebottle.gif";
        setTimeout(()=>{
          char1.src = "image/1-amanohyo.gif";
        },2000)       
      }
      //fighter2
      if(event.keyCode===37){
        left =left-10
        char2.style.left = left +"px";
        char2.src = "image/amon-double-dragon-neogeo-dash.gif";
        char2.style.transform ="scalex(1)";
         setTimeout(()=>{
          char2.src = "image/amon-double-dragon-neogeo-stand.gif";
          
        },1000)
         
      }
      if(event.keyCode===39){
        left =left+10
        char2.style.left = left +"px";
        char2.src = "image/amon-double-dragon-neogeo-dash.gif";
        char2.style.transform ="scalex(-1)";
        setTimeout(()=>{
          char2.src = "image/amon-double-dragon-neogeo-stand.gif";
          char2.style.transform ="scalex(1)"
        },1000)
      }
      if(event.keyCode===32){
        char2.src = "image/amon-double-dragon-neogeo-kick.gif";
        char2.style.transform ="scalex(-1)";
        setTimeout(()=>{
          char2.src = "image/amon-double-dragon-neogeo-stand.gif";
        },2000)       
      }
     
    }

    window.onkeydown = animateChar


    //  left=0
    // function animateChar2(){
      
    //   //fighter2
    //   if(event.keyCode===37){
    //     left =left+10
    //     char2.style.left = left +"px";
    //     char2.src = "image/amon-double-dragon-neogeo-stand.gif";
        
         
    //   }
    //   if(event.keyCode===39){
    //     left =left-10
    //     char2.style.left = left +"px";
    //     char2.src = "image/amon-double-dragon-neogeo-stand.gif";
    //     char2.style.transform ="scalex(-1)";
    //   }
    //   if(event.keyCode===32){
    //     char2.src = "image/amon-double-dragon-neogeo-kick.gif";
    //     char2.style.transform ="scalex(-1)";
    //     setTimeout(()=>{
    //       char2.src = "image/amon-double-dragon-neogeo-stand.gif";
    //     },2000)       
    //   }
    // }
    
    // window.onkeydown = animateChar2




