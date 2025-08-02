var navbaraactive1 = document.querySelectorAll('.navbaraactive')
navbaraactive1.forEach(navli => {
    navli.addEventListener('click',()=>
    {
        navbaraactive1.forEach(item => item.classList.remove('active'));
        navli.classList.add('active');
    })
    
});