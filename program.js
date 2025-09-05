var map = L.map('map').setView([4.628115509629074, -74.0659940559596], 13);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);
var marker = L.marker([4.628115509629074, -74.0659940559596]).addTo(map);
var marker = L.marker([4.628115509629074, -74.0659940559596]).addTo(map);