function shuffleProjects(){

    let container = document.getElementById("projects");

    let projects = Array.from(container.children);

    projects.sort(function(){
        return Math.random() - 0.5;
    });

    projects.forEach(function(project){
        container.appendChild(project);
    });

}

function goTo(section){

    document.getElementById(section).scrollIntoView();

}

function changeBanner(){

    let banner = document.getElementById("banner");

    let colours = [
        "linear-gradient(120deg,#3a7bd5,#00d2ff)",
        "linear-gradient(120deg,#43cea2,#185a9d)"
    ];

    let random = Math.floor(Math.random()*colours.length);

    banner.style.background = colours[random];

}