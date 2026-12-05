document.getElementById('yr').textContent=new Date().getFullYear();
var nv=document.getElementById('nv');document.getElementById('mb').onclick=function(){nv.classList.toggle('open')};
nv.onclick=function(){nv.classList.remove('open')};
document.getElementById('tb').onclick=function(e){var b=e.target.closest('button');if(!b)return;
document.querySelectorAll('#tb button').forEach(function(x){x.classList.toggle('on',x===b)});
document.querySelectorAll('.card').forEach(function(c){c.style.display=(b.dataset.f==='all'||c.dataset.g===b.dataset.f)?'':'none'})};
