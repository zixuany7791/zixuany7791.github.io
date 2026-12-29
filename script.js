let ownerName = "Zixuan Yu"; 
let userName = "zixuany7791";

document.querySelectorAll(".owner-name").forEach((e) => {
    e.innerHTML = ownerName;
});

document.querySelector("#fork").href = "http://github.com/" + userName + "/" + userName + ".github.io";
