var map = L.map("map", { zoomControl: false }).setView([23, 80], 5,L.CRS.EPSG4326);

// -------------------------------------------------base map---------------------//
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution:
    '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);



// -------------------------------------------------Control---------------------//
function zoomin() {
    map.setZoom(map.getZoom() + 1);
  }
  
  function zoomout() {
    map.setZoom(map.getZoom() - 1);
  }
  
  const toggleFullscreenButton = document.getElementById("toggleFullscreen");
  toggleFullscreenButton.addEventListener("click", toggleFullscreen);
  function toggleFullscreen() {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      document.documentElement.requestFullscreen();
    }
  }
  
  $(document).ready(function() {
    $(".home").click(function() {
      map.setView([23, 80], 5);
    });
  });





