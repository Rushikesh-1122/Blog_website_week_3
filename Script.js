let blogs = JSON.parse(localStorage.getItem("blogs")) || [];

function displayBlogs(){

let blogContainer = document.getElementById("blogs");

blogContainer.innerHTML = "";

blogs.forEach((blog,index)=>{

let blogDiv = document.createElement("div");
blogDiv.classList.add("blog");

blogDiv.innerHTML = `
<h3>${blog.title}</h3>
<p>${blog.content}</p>
<button class="delete-btn" onclick="deleteBlog(${index})">Delete</button>
`;

blogContainer.appendChild(blogDiv);

});

}

function addBlog(){

let title = document.getElementById("title").value;
let content = document.getElementById("content").value;

if(title==="" || content===""){
alert("Please fill all fields");
return;
}

let blog = {
title:title,
content:content
};

blogs.push(blog);

localStorage.setItem("blogs", JSON.stringify(blogs));

document.getElementById("title").value="";
document.getElementById("content").value="";

displayBlogs();

}

function deleteBlog(index){

blogs.splice(index,1);

localStorage.setItem("blogs", JSON.stringify(blogs));

displayBlogs();

}

displayBlogs();
