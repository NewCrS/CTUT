function rtnCtut() {
  window.location.href = "http://ctuet.edu.vn/";
}
function rtnHome() {
  window.location.href = "/";
}

document.getElementById("rtn-ctut-btn")?.addEventListener("click", rtnCtut)
document.getElementById("rtn-hsv-btn")?.addEventListener("click", rtnHsv)
document.getElementById("rtn-home-btn")?.addEventListener("click", rtnHome)
