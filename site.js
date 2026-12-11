// Shared header and footer. Edit the menu here once.
(function () {
  var pages = [
    ["index.html", "Home"],
    ["events.html", "Events & AV"],
    ["media.html", "Video & Photo"],
    ["marketing.html", "Marketing"],
    ["wall.html", "The White Wall"],
    ["contact.html", "FAQ & Contact"]
  ];
  var here = document.body.dataset.page;

  var links = pages.map(function (p) {
    var current = p[0] === here + ".html" ? ' aria-current="page"' : "";
    return '<a href="' + p[0] + '"' + current + ">" + p[1] + "</a>";
  }).join("");

  document.body.insertAdjacentHTML("afterbegin",
    '<header class="top"><a class="logo" href="index.html">WHITE <span>ROOM</span></a>' +
    '<button class="menu" aria-expanded="false">MENU</button><nav>' + links + "</nav></header>");

  document.body.insertAdjacentHTML("beforeend",
    "<footer><span>White Room &middot; Kuala Lumpur, Malaysia</span>" +
    '<span><a href="https://instagram.com/paint.whiteroom" target="_blank" rel="noopener">@paint.whiteroom</a> &middot; ' +
    '<a href="mailto:paint.whiteroom@gmail.com">paint.whiteroom@gmail.com</a> &middot; ' +
    '<a href="tel:+60196100470">+60 19-610 0470</a></span><span>Draft mockup</span></footer>');

  var menu = document.querySelector(".menu");
  menu.addEventListener("click", function () {
    var open = document.querySelector(".top nav").classList.toggle("open");
    menu.setAttribute("aria-expanded", open);
  });

})();
