let latitude = "";
let longitude = "";

window.onload = function() {

    if(navigator.geolocation){

        navigator.geolocation.getCurrentPosition(
            function(position){

                latitude = position.coords.latitude;
                longitude = position.coords.longitude;

                console.log("Latitude:", latitude);
                console.log("Longitude:", longitude);
                document.getElementById("gps").innerText = "Latitude: " + latitude + " | Longitude: " + longitude;

            },
            function(error){
                alert("Location permission denied.");
            }
        );

    }

};

document
.getElementById("photo")
.addEventListener("change", function(event){

    const file = event.target.files[0];

    if(file){

        const preview =
            document.getElementById("preview");

        preview.src =
            URL.createObjectURL(file);

        preview.style.display = "block";
    }

});

function submitReport() {

    alert("Button clicked");

    const fullname =
        document.getElementById("fullname").value;

    const contact =
        document.getElementById("contact").value;

    const incident =
        document.getElementById("incident").value;

    const description =
        document.getElementById("description").value;

    if(fullname === "" || contact === ""){
        alert("Please complete all required fields.");
        return;
    }

    console.log("GPS:", latitude, longitude);
    alert(
        "Latitude: " + latitude +
        "\nLongitude: " + longitude
    );
    window.open(
        "https://www.google.com/maps?q=" +
        latitude + "," + longitude,
        "_blank"
    );

    alert("Emergency report submitted.");
}