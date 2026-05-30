let btn = document.getElementById("sub");
let name;
let url;
let main = document.querySelector(".body2");
let index = 0;

let fun = function() {
    let div = document.createElement("div");
    div.classList.add("b");

    let nm = document.createElement("p");
    let idx = document.createElement("p");

    idx.innerHTML = index;

    nm.innerHTML = name;
    
    div.appendChild(idx);
    div.appendChild(nm);

    let vis = document.createElement("button");
    let D_vis = document.createElement("div");
    let del = document.createElement("button");
    let D_del = document.createElement("div");

    del.innerHTML = "Delete";
    vis.innerHTML = "Visit";

    del.style.backgroundColor = "#D30820";
    vis.style.backgroundColor = "#8A9E23";

    del.id = "d" + index;
    vis.id = "v" + index;
    
    D_vis.appendChild(vis);
    D_del.appendChild(del);
    
    div.appendChild(D_vis);
    div.appendChild(D_del);
    
    main.appendChild(div);

    vis.onclick = function() {
        window.open(url, "_blank","","");
    }
}

 for (let i = 0; i < localStorage.length; i++) {
    let arr = localStorage.getItem(i).split(",");

    name = arr[0];
    url = arr[1];
    index = arr[2];

    fun();
}


btn.onclick = function() {
    name = document.getElementById("name").value;
    url = document.getElementById("url").value;

    if (name == "") alert("Enter name");
    
    else if (url.length <= 12 || 
        url.substr(0, 8) != "https://" || 
        url.substr(url.length - 4) != ".com") 
            alert("Enter a valid URL");

    else {
        index++;

        localStorage.setItem(localStorage.length, [name, url, index]);
    
        fun();
    }
}