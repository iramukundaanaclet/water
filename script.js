function toggleMenu(){
document.getElementById('navLinks').classList.toggle('show');
}


function goTools(){
document.getElementById('tools').scrollIntoView({behavior:'smooth'});
}


function searchTool(){
let input=document.getElementById('search').value.toLowerCase();
let cards=document.querySelectorAll('.card');
cards.forEach(card=>{
let name=card.getAttribute('data-name');
card.style.display = name.includes(input)? 'block':'none';
});
}


function sendForm(e){
e.preventDefault();
let name=document.getElementById('name').value;
document.getElementById('status').innerText=`Thank you ${name}, message sent successfully!`;
document.querySelector('form').reset();
}