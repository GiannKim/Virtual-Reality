class Tree{
  constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = y;

    this.obj = document.createElement("a-cone");
    this.obj.setAttribute("color","green");
    this.obj.setAttribute("height",2);
    this.obj.setAttribute("position",{x:x,y:y,z:z});
    this.obj.setAttribute("scale","0.5 0.5 0.5");
    scene.append(this.obj);

  }
}