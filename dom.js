console.log("Hello world")

// let boxes = document.getElementsByClassName("box")
// console.log(boxes)

// boxes[2].style.background = "green"
document.getElementById("green").style.background = "green"

// Handle file uploads for achievement cards
document.getElementById('upload1').addEventListener('change', function(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('img1').src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
});

document.getElementById('upload2').addEventListener('change', function(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('img2').src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
});

document.getElementById('upload3').addEventListener('change', function(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('img3').src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
});
