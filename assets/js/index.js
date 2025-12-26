// task 111111111111111111111111111111111111111111111111111111111111111111111
// sections declaretion
var hero_section =document.getElementById("hero-section");
var about =document.getElementById("about");
var portfolio =document.getElementById("portfolio");
var experience =document.getElementById("experience");
var testimonials =document.getElementById("testimonials");
var contact =document.getElementById("contact");
var buttons_fonts = document.querySelectorAll(".font-option");

// nav links declaretion
var nav_hero=document.getElementById("nav_hero")
var nav_about=document.getElementById("nav_about")
var nav_portfolio=document.getElementById("nav_portfolio")
var nav_experience=document.getElementById("nav_experience")
var nav_testimonials=document.getElementById("nav_testimonials")
var nav_contact=document.getElementById("nav_contact")


// add class active for opened sections
window.addEventListener("scroll", () => {
    const windowHeight = window.innerHeight;

    const section_hero_Top = hero_section.getBoundingClientRect().top;
    const section_hero_Bottom = hero_section.getBoundingClientRect().bottom;
    if (section_hero_Top <= windowHeight && section_hero_Bottom>=windowHeight) {
        nav_hero.classList.add("active")
    }else{
        nav_hero.classList.remove("active")
    }

    const section_about_Top = about.getBoundingClientRect().top;
    const section_about_Bottom = about.getBoundingClientRect().bottom;
    if(section_about_Top <= windowHeight && section_about_Bottom>=windowHeight){
        nav_about.classList.add("active")
    }else{
        nav_about.classList.remove("active")
    }

    const section_portfolio_Top = portfolio.getBoundingClientRect().top;
    const section_portfolio_Bottom = portfolio.getBoundingClientRect().bottom;
    if(section_portfolio_Top <= windowHeight && section_portfolio_Bottom>=windowHeight){
        nav_portfolio.classList.add("active")
    }else{
        nav_portfolio.classList.remove("active")
    }

    const section_experience_Top = experience.getBoundingClientRect().top;
    const section_experience_Bottom = experience.getBoundingClientRect().bottom;
    if(section_experience_Top <= windowHeight && section_experience_Bottom>=windowHeight){
        nav_experience.classList.add("active")
    }else{
        nav_experience.classList.remove("active")
    }

    const section_testimonials_Top = testimonials.getBoundingClientRect().top;
    const section_testimonials_Bottom = testimonials.getBoundingClientRect().bottom;
    if(section_testimonials_Top <= windowHeight && section_testimonials_Bottom>=windowHeight){
        nav_testimonials.classList.add("active")
    }else{
        nav_testimonials.classList.remove("active")
    }

    const section_contact_Top = contact.getBoundingClientRect().top;
    const section_contact_Bottom = contact.getBoundingClientRect().bottom;
    if(section_contact_Top <= windowHeight && section_contact_Bottom>=windowHeight){
        nav_contact.classList.add("active")
    }else{
        nav_contact.classList.remove("active")
    }

});
var theme_btns=document.querySelectorAll("#theme-colors-grid button");
if(localStorage.getItem("font")){
    document.body.classList.remove(
        "font-cairo",
        "font-tajawal",
        "font-alexandria"
    );
    document.body.classList.add(`font-${localStorage.getItem("font")}`);
    buttons_fonts.forEach(ele => {
        if(ele.dataset.font===localStorage.getItem("font")){
            ele.classList.add(
                "active",
                "border-primary",
                "bg-slate-50",
                "dark:bg-slate-800"
            );
            ele.classList.remove(
                "border-slate-200",
                "dark:border-slate-700"
            );
        }else{
            ele.classList.remove(
                "active",
                "border-primary",
                "bg-slate-50",
                "dark:bg-slate-800"
            );
            ele.classList.add(
                "border-slate-200",
                "dark:border-slate-700"
            );
        }
    });
}else{
    document.body.classList.add(`font-tajawal`);
    document.querySelector(`[data-font="tajawal"]`).classList.add(
        "active",
        "border-primary",
        "bg-slate-50",
        "dark:bg-slate-800"
    );
    document.querySelector(`[data-font="tajawal"]`).classList.remove(
        "border-slate-200",
        "dark:border-slate-700"
    );
}

if(localStorage.getItem("primaryColor") && localStorage.getItem("secondaryColor") ){
    theme_btns.forEach(ele => {
        if(ele.dataset.primary===localStorage.getItem("primaryColor") && ele.dataset.secondary===localStorage.getItem("secondaryColor") ){
            ele.classList.add(
                "ring-2",
                "ring-primary",
                "ring-offset-2",
                "ring-offset-white", 
                "dark:ring-offset-slate-900"
            );
        }else{
            ele.classList.remove(
                "ring-2",
                "ring-primary",
                "ring-offset-2",
                "ring-offset-white", 
                "dark:ring-offset-slate-900"
            );
        }
    });
    document.documentElement.style=`--color-primary: ${localStorage.getItem("primaryColor")}; --color-secondary: ${localStorage.getItem("primaryColor")};`
}else{
        document.documentElement.style=`--color-primary:#6366f1; --color-secondary: #8b5cf6;`
        document.querySelector(`[data-primary="#6366f1"]`).classList.add(
                "ring-2",
                "ring-primary",
                "ring-offset-2",
                "ring-offset-white", 
                "dark:ring-offset-slate-900"
            );

}
// #####################################################################################
// task2222222222222222222222222222222222222222222222222222222222222222222222222222222222222
// html declaretion
var html=document.documentElement;
// button switch mode declaretion
var btn_switch=document.getElementById("theme-toggle-button")
// function switch mode
btn_switch.addEventListener("click",function(){
    if (html.classList.contains("dark")){
        html.classList.remove("dark")
    }else{
        html.classList.add("dark")
    }
})

// ##############################################################################################
// task 333333333333333333333333333333333

// declaretion of portfolio-filter-buttons
var portfolio_btns=document.querySelectorAll(".portfolio-filter");
// declaretion of portfolio-taps
var portfolio_item=document.querySelectorAll(".portfolio-item")

portfolio_btns.forEach(btn => {
    btn.addEventListener("click",function(e){
        portfolio_btns.forEach(ele => {
            ele.classList.add(
                "hover:bg-slate-100",
                "dark:hover:bg-slate-700",
                "bg-white", 
                "dark:bg-slate-800",
                "text-slate-600",
                "dark:text-slate-300",
                "border",
                "border-slate-300",
                "dark:border-slate-700",
                "active"
            );
            ele.classList.remove(
                "hover:shadow-lg",
                "hover:shadow-primary/50",
                "active",
                "bg-linear-to-r",
                "from-primary",
                "to-secondary",
                "text-white",
                "shadow-lg",
                "shadow-primary/50"
            );
        });
        e.currentTarget.classList.add(
            "hover:shadow-lg",
            "hover:shadow-primary/50",
            "active",
            "bg-linear-to-r",
            "from-primary",
            "to-secondary",
            "text-white",
            "shadow-lg",
            "shadow-primary/50"
        );
        e.currentTarget.classList.remove(
            "hover:bg-slate-100",
            "dark:hover:bg-slate-700",
            "bg-white", 
            "dark:bg-slate-800",
            "text-slate-600",
            "dark:text-slate-300",
            "border",
            "border-slate-300",
            "dark:border-slate-700",
            "active"
        );
        const category= e.currentTarget.dataset.filter
        
        portfolio_item.forEach(item => {
            if(category!="all"){
                if(item.dataset.category==category){
                    item.classList.remove(
                        "bg-white",
                        "border-slate-300",
                        "hover:border-secondary"
                    )
                    item.classList.add(
                        "bg-slate-50",
                        "border-slate-200",
                        "hover:border-primary"
                    )
                    item.style.display="block";
                    item.style.opacity=1;
                }else{
                    item.classList.remove(
                        "bg-slate-50",
                        "border-slate-200",
                        "hover:border-primary"
                    )
                    item.classList.add(
                        "bg-white",
                        "border-slate-300",
                        "hover:border-secondary"
                    )
                    item.style.display="none";
                    item.style.opacity=0;
                }
            }else{
                item.classList.remove(
                    "bg-white",
                    "border-slate-300",
                    "hover:border-secondary"
                )
                item.classList.add(
                    "bg-slate-50",
                    "border-slate-200",
                    "hover:border-primary"
                )
                item.style.display="block";
                item.style.opacity=1;
            }
        });
    })

});

// ##############################################################################################
// task 44444444444444444444444444444444444444444444444444444

// declaretion of testimonials-carousel
var testimonials_carousel=document.getElementById("testimonials-carousel");
// declaretion of next and previous buttons
var next_testimonial=document.getElementById("next-testimonial");
var prev_testimonial=document.getElementById("prev-testimonial");
// declaretion indecators
var carousel_indicator=document.querySelectorAll(".carousel-indicator")
var translate=0
var index_indecator=0

carousel_indicator.forEach(inid => {
    inid.addEventListener("click",function(e){
        carousel_indicator.forEach(ele => {
            ele.classList.remove(
                "active",
                "bg-accent",
                "scale-125"
            );
            ele.classList.add(
                "bg-slate-400",
                "dark:bg-slate-600",
            );
        });
        e.currentTarget.classList.add(
            "active",
            "bg-accent",
            "scale-125"
        );
        e.currentTarget.classList.remove(
            "bg-slate-400",
            "dark:bg-slate-600",
        );
        if(e.currentTarget.dataset.index==="0"){
            translate=0;
            testimonials_carousel.style.transform = `translateX(${translate}%)`;
            index_indecator=0;
        }else if(e.currentTarget.dataset.index==="1"){
            translate=33.3333333;
            testimonials_carousel.style.transform = `translateX(${translate}%)`;
            index_indecator=1;
        }else if(e.currentTarget.dataset.index==="2"){
            translate=66.6666666;
            testimonials_carousel.style.transform = `translateX(${translate}%)`;
            index_indecator=2;
        }else if(e.currentTarget.dataset.index==="3"){
            translate=99.9999999;
            testimonials_carousel.style.transform = `translateX(${translate}%)`;
            index_indecator=3;
        }
    })
});
next_testimonial.addEventListener("click",function(){
    translate+=33.3333333;
    index_indecator+=1
    if(Math.round(translate)>100){
        translate=0
        index_indecator=0
    }
    carousel_indicator.forEach(ele => {
        ele.classList.add(
            "bg-slate-400",
            "dark:bg-slate-600",
        );
        ele.classList.remove(
            "active",
            "bg-accent",
            "scale-125"
        );
    });
    document.querySelector(`[data-index="${index_indecator}"]`).classList.add(
            "active",
            "bg-accent",
            "scale-125"
        );
    document.querySelector(`[data-index="${index_indecator}"]`).classList.remove(
            "bg-slate-400",
            "dark:bg-slate-600",
        );

    testimonials_carousel.style.transform = `translateX(${translate}%)`;
})
prev_testimonial.addEventListener("click",function(){
    translate-=33.3333333;
    index_indecator-=1
    if(Math.round(translate)<0){
        translate=100
        index_indecator=3
    }
    carousel_indicator.forEach(ele => {
        ele.classList.add(
            "bg-slate-400",
            "dark:bg-slate-600",
        );
        ele.classList.remove(
            "active",
            "bg-accent",
            "scale-125"
        );
    });
    document.querySelector(`[data-index="${index_indecator}"]`).classList.add(
        "active",
        "bg-accent",
        "scale-125"
    );
    document.querySelector(`[data-index="${index_indecator}"]`).classList.remove(
        "bg-slate-400",
        "dark:bg-slate-600",
    );
    testimonials_carousel.style.transform = `translateX(${translate}%)`;
})

// #####################################################################################
// task 555555555555555555555555555555555555555555555555555555555555555555555
//  declaretion gear button
var settings_toggle=document.getElementById("settings-toggle")
//  declaretion sidebar
var settings_sidebar =document.getElementById("settings-sidebar")

settings_toggle.addEventListener("click",function(e){
    e.stopPropagation();
    if(settings_sidebar.classList.contains("translate-x-full")){
        open_sidebar();
    }else{
        close_sidebar();
    }
})

// buttons fonts declaretion
var buttons_fonts = document.querySelectorAll(".font-option");

buttons_fonts.forEach(btn => {
    btn.addEventListener("click", function (e) {

        buttons_fonts.forEach(ele => {
        ele.classList.remove(
            "active",
            "border-primary",
            "bg-slate-50",
            "dark:bg-slate-800"
        );
        ele.classList.add(
            "border-slate-200",
            "dark:border-slate-700"
        );
        });

        e.currentTarget.classList.add(
        "active",
        "border-primary",
        "bg-slate-50",
        "dark:bg-slate-800"
        );

        e.currentTarget.classList.remove(
        "border-slate-200",
        "dark:border-slate-700"
        );
        const font = e.currentTarget.dataset.font;
        localStorage.setItem("font",e.currentTarget.dataset.font)
        document.body.classList.remove(
            "font-cairo",
            "font-tajawal",
            "font-alexandria"
        );
        document.body.classList.add(`font-${localStorage.getItem("font")}`);
    });
    });

function close_sidebar(){
    settings_sidebar.classList.replace("translate-x-0","translate-x-full")
}
function open_sidebar(){
    settings_sidebar.classList.replace("translate-x-full","translate-x-0")
}

// closing btn in sidebar
var close_settings=document.getElementById("close-settings"); 
close_settings.addEventListener("click",function(){
    close_sidebar();
})

window.addEventListener("click",function(e){
    const isOpen= settings_sidebar.classList.contains("translate-x-0")
    if(!settings_sidebar.contains(e.target) && isOpen){
        close_sidebar();
    }
})
settings_sidebar.addEventListener("click", function (e) {
    e.stopPropagation();
});

// buttons theme declaretion
var theme_btns=document.querySelectorAll("#theme-colors-grid button");
theme_btns.forEach(btn => {
    btn.addEventListener("click",function(e){
        theme_btns.forEach(ele => {
            ele.classList.remove(
                "ring-2",
                "ring-primary",
                "ring-offset-2",
                "ring-offset-white", 
                "dark:ring-offset-slate-900"
            );
        });
        e.currentTarget.classList.add(
            "ring-2",
            "ring-primary",
            "ring-offset-2",
            "ring-offset-white", 
            "dark:ring-offset-slate-900"
        );
        const primary_color= e.currentTarget.dataset.primary;
        localStorage.setItem("primaryColor",e.currentTarget.dataset.primary)
        const secondary_color= e.currentTarget.dataset.secondary;
        localStorage.setItem("secondaryColor",e.currentTarget.dataset.secondary)
        document.documentElement.style=`--color-primary: ${localStorage.getItem("primaryColor")}; --color-secondary: ${localStorage.getItem("secondaryColor")};`
    })
});

// button reset settings declaretion
var reset_settings = document.getElementById("reset-settings");
reset_settings.addEventListener("click",function(){
        theme_btns.forEach(ele => {
            ele.classList.remove(
                "ring-2",
                "ring-primary",
                "ring-offset-2",
                "ring-offset-white", 
                "dark:ring-offset-slate-900"
            );
        });
        buttons_fonts.forEach(ele => {
            ele.classList.remove(
                "active",
                "border-primary",
                "bg-slate-50",
                "dark:bg-slate-800"
            );
            ele.classList.add(
                "border-slate-200",
                "dark:border-slate-700"
            );
        });
    var reset_color= document.querySelector('[title="Purple Blue"]');
    var reset_font = document.querySelector('[data-font="tajawal"]');
    reset_color.classList.add(
                "ring-2",
                "ring-primary",
                "ring-offset-2",
                "ring-offset-white", 
                "dark:ring-offset-slate-900"
            );
    reset_font.classList.add(
        "active",
        "border-primary",
        "bg-slate-50",
        "dark:bg-slate-800"
        );
    reset_font.classList.remove(
        "border-slate-200",
        "dark:border-slate-700"
        );
    document.documentElement.style=`--color-primary:#6366f1 ; --color-secondary:#8b5cf6;`
    localStorage.setItem("font","tajawal")
    localStorage.setItem("primaryColor","#6366f1")
    localStorage.setItem("secondaryColor","#8b5cf6")
    document.body.classList.remove("font-alexandria");
    document.body.classList.remove("font-cairo");
    document.body.classList.remove("font-tajawal");
    close_sidebar();
})


// #####################################################################################
// task 66666666666666666666666666666666666666666666666666666666666666666666
// scroll-to-top declaretion
var scroll_to_top=document.getElementById("scroll-to-top")
window.addEventListener("scroll",function(){
    const scrollY = window.scrollY;
    if(scrollY >500){
        scroll_to_top.classList.remove(
            "opacity-0",
            "invisible"
    );
    }else{
        scroll_to_top.classList.add(
            "opacity-0",
            "invisible"
    );  
    }
})
scroll_to_top.addEventListener("click",function(){
    window.scrollTo(0, 0);
});

