document.querySelector('#myimg button').addEventListener('click',myfunc);
document.querySelector('button').addEventListener('click',myfunc2);

function myfunc(){
    var parent = document.querySelector('#myimg');
    var newp = document.createElement('img');
    newp.id='newimg'
  
  newp.src="images/2.png";
  parent.appendChild(newp);
  
  
}
function myfunc2(){
 

  var myChild = document.querySelectorAll('p');
  for(i=0;myChild.length;i++)
  myChild[i].remove();


}
 