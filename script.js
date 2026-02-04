var btn = document.querySelector('button');
var main = document.querySelector('main');

btn.addEventListener('click',()=>{

    var div = document.createElement('div');

    var c1=Math.floor(Math.random()*256)
    var c2=Math.floor(Math.random()*256)
    var c3=Math.floor(Math.random()*256)

    var a = Math.random()*100;
    var b = Math.random()*100;
    var c = Math.random()*360;

    div.style.height = "50px"
    div.style.width = "50px"
    div.style.backgroundColor = `rgb(${c1},${c2},${c3})`

    div.style.position = 'absolute';
    div.style.left=a+"%"
    div.style.top=b+"%";
    div.style.rotate=c+"deg"

    main.appendChild(div)
})