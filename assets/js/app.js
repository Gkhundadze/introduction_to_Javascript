const burgerBtn = document.querySelector('.line-container');
const overlayMenu = document.querySelector('.overlay');
const closeBtn = document.querySelector('.close');



// burgerBtn.addEventListener('click', () => {
//     overlayMenu.style.display = 'block';
//     }   
// )
// closeBtn.addEventListener('click', () => {
//     overlayMenu.style.display = 'none';
//     }   
// )    


burgerBtn.addEventListener('click', () => {
    overlayMenu.classList.add('active');
});

closeBtn.addEventListener('click', () => {
    overlayMenu.classList.remove('active');
});