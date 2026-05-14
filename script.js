const menu = document.getElementById("menu");
const projects = document.getElementById("select-1");
const dropdown_projects = document.getElementById("projects");
const body = document.querySelectorAll("body");
let dropdown_projects_visible = false;

menu.addEventListener('mouseenter', () => {

    menu.style.maxWidth = '90%';
    menu.style.marginLeft = '5%';
    dropdown_projects.style.right = '5%';       /* Temperory Solution*/
});

menu.addEventListener('mouseleave', () => {

    menu.style.maxWidth = '80%';
    menu.style.marginLeft = '10%';
    dropdown_projects.style.right = '10%';     /* Temperory Solution*/
});

projects.addEventListener('mouseenter', () => {
  projects.style.fontSize = '26px';

});

projects.addEventListener('mouseleave', () => {

  projects.style.fontSize = '24px';

  
});

projects.addEventListener('click', () => {
    if(dropdown_projects_visible) {
        dropdown_projects.style.display = 'none';
        dropdown_projects_visible = false;
    } else {
        dropdown_projects.style.display = 'block';
        dropdown_projects_visible = true;

    }

});

body.addEventListener('click', () => {
    if(dropdown_projects_visible) {
        dropdown_projects.style.display = 'none';
        dropdown_projects_visible = false;
    } 

});

dropdown_projects.addEventListener('mouseleave', () => {
    menu.style.maxWidth = '80%';
    menu.style.marginLeft = '10%';
    dropdown_projects.style.right = '10%';     /* Temperory Solution*/
  
});



