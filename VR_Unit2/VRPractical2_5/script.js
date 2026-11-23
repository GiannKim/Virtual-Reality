/* Note
   Feel free to use classes from past classwork and practical activities.  You may also create new classes.  
   If you wish to use objects from Unit 1, you can use cloneNode( ) to duplicate them.  As an added bonus you 
   can also incorporate classes that have animations integrated into them. 
*/

/* Challenge 1
   Add appropriate classes to use as objects in your maze.  Choose characters to represent these objects and 
   position them in the maze.   In Challenge 3 and 4, you will generate the maze along with any other object 
   you chose to put in the maze.  Get Creative!
*/

let maze = [
  "xxxxxxxxxxxxxxxxxxxxxxx",
  "xtx---xxx--------x---xx",
  "x---x----x-xxxxx---x-xx",
  "xsxxxxxx-x---xtx-xxx-xx",
  "xxxx---x-x-x-x---xs----",
  "x----xsx-xxx-xxxxxxxxxx",
  "x-xxxxx----x-----xx---x",
  "x----xsxxx-x-x-x-xx-x-x",
  "xxtx-x---x---x-x----xtx",
  "xsxx-x-x-xxxxx-x-xxxxxx",
  "x----xsx-x-----xsxs---x",
  "xxxx-xxx-x-x-x-txxxxx-x",
  "---------xsx-xxx----x-x",
  "xxxx-xxx-xxx---x-xx-x-x",
  "xssx-xtx--txxx-xsxx---x",
  "x--x-x-xxxx----xx---x-x",
  "x-----------xx----x-xtx",
  "xxxxxxxxxxxxxxxxxxxxxxx",
];

/* Challenge 2
   Add appropriate classes to use as objects in your map.  Choose characters to represent these objects and position them on the map.   In Challenge 5 and 6, you will generate the map using the character representation of the objects you chose to place in the world. Get Creative!
*/

let scene, snowmen = [];

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  for(let r = 0; r < maze.length; r++){
    let row = maze[r];
    let cols = row.split("");
    for(let c = 0; c < cols.length; c++){
      if(cols[c] == "x"){
        new Block(c,1,r)
      }
      else if(cols[c] == "t"){
        new Tree(c,1,r);
      }else if(cols[c]=="s"){
        let snowman = new Snowman(c,0,r);
        snowmen.push(snowman);
      }
    }
    /* Challenge 3
      Choose a technique to traverse the each character in the string.
    */ 
    /* Challenge 4
       Make an appropriate decision based on the characters you chose to enter 
       in the maze.  Create an instance of the corresponding object.
    */
  }
  loop();
})
function loop() {
  for(let i = 0; i < snowmen.length; i++){
    snowmen[i].spin();
  }
  window.requestAnimationFrame( loop )
}