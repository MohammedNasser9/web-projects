/* Section Header Starts */
{
    //  Toggle NavBar in small screens
    let barsIcon = document.getElementById('menubars');
    let navBar = document.querySelector('.nav-bar')
    barsIcon.onclick = _ => {
        barsIcon.classList.toggle('fa-times')
        navBar.classList.toggle('active')
        navBar.onclick = _ => {
            barsIcon.classList.toggle('fa-times')
            navBar.classList.toggle('active')
        }
    }
    // Toggle Search Form
    let searchForm = document.getElementById('frm-search');
    let searchIcon = document.getElementById('search');
    let xIcon = document.querySelector('.hide-form');
    searchIcon.addEventListener('click', _ => {
        searchForm.classList.toggle('active');
    })
    xIcon.onclick = () => {
        searchForm.classList.toggle('active');
    }

    
    // change active section when scrolling to;
    let navlinks = document.querySelectorAll('.header .nav-bar a');
    let sections = document.querySelectorAll('body section');
    window.onscroll = () => {
        
        // Change header background when scrolling
        if(scrollY > 0) navBar.parentElement.classList.add('active');
        else navBar.parentElement.classList.remove('active');

        sections.forEach( sec => {
            let top = window.scrollY;
            let setHeight = sec.offsetHeight;
            let setTop = sec.offsetTop - 50;

            if(top >= setTop  &&  top <= (setHeight + setTop) ){
                navlinks.forEach( link => {
                    link.classList.remove('active');
                })
               let activeLink = document.querySelector(`.header .nav-bar a[href='#${sec.id}']`);
               activeLink.classList.add('active');   
            }
        })
    }
}

/* Secton Home Starts */
    // Swipper
{
    var swiper = new Swiper(".home", {
        spaceBetween: 20,
        centeredSlides: true,
        autoplay: {
          delay: 7500,
          disableOnInteraction: false,
        },
        pagination: {
          el: ".swiper-pagination",
          clickable: true,
        },
        loop:true,
      });
}
{
    var swiper = new Swiper(".review .container", {
        spaceBetween: 15,
        centeredSlides: true,
        autoplay: {
          delay: 3500,
          disableOnInteraction: false,
        },
        loop:true,
        breakpoints:{
            0:{
                slidesPerView: 1,
            },
            440:{
                slidesPerView: 2,
            },
            968:{
                slidesPerView: 3,
            },
            1424:{
                slidesPerView: 4,
            },
        },
      });
}

