(function(){
var nav=document.querySelector('.nav');
var t=document.querySelector('.navtoggle');
if(nav&&t){
t.addEventListener('click',function(){
var o=nav.classList.toggle('nav-open');
t.setAttribute('aria-expanded',o?'true':'false');
t.textContent=o?'Close':'Menu';
});
}
})();
