const toggele = document.getElementById('toggle');
const menu = document.getElementById('menu');

toggele.addEventListener("click", () => {
  menu.classList.toggle("active");
  console.log('sssss');

})

document.querySelector('a[href="#home"]').addEventListener('click', () => {
  const home = document.querySelector('#home');

  home.classList.remove('aos-animate');

  setTimeout(() => {
    AOS.refresh();
  }, 300);
});


function mode() {
  const body = document.body;
  const icon = document.getElementById('icon');

  body.classList.toggle("light");

  console.log('ss');

  if (body.classList.contains("light")) {
    icon.classList.remove("fa-sun");
    icon.classList.add("fa-moon");
  }else {
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun")
  }
}
