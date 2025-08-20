let ratingButtons = document.querySelectorAll('.rating-btn')
let submitButton = document.querySelector('.submit-btn')
let ratingstate = document.getElementById('rating-state')
let thankyoustate = document.getElementById('thankyou-state')
let selectedrating = document.getElementById('selected-rating-number')

let selectedRating=0;

ratingButtons.forEach((btn)=>{
    btn.addEventListener('click',()=>{
        ratingButtons.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedRating = btn.textContent;
    });
});
submitButton.addEventListener('click',()=>{
    if(selectedRating > 0 ){
    ratingstate.style.display ='none';
    thankyoustate.style.display='flex';
    selectedRating.textContent=selectedRating
}else{
    alert('please select a rating before submitting.');
}
});