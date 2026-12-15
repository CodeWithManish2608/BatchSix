class Parent {
  protected familySecret: string = "Grandma's cookie recipe";

  public tellSecret() { //inside class so we can see the output even after protected

    console.log(this.familySecret); //"Grandma's cookie recipe";
  }
}
class child extends Parent{

    public tellEveryOne()
    {
        console.log("child is know about secreate " + this.familySecret)
    }
}

const c = new child()
c.tellEveryOne()
//console.log(c.familySecret); 
