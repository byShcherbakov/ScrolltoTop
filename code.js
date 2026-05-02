const btn = document.querySelector('.btn-top');

const showBtn =()=>{
    window.addEventListener('scroll',()=>{
        console.log(window.scrollY);

        if(window.scrollY<100){
            btn.classList.add('show');
        }else{
            btn.classList.remove('show');
        }


    });
};

btn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});


showBtn()