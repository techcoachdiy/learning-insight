Reads Markdown

fetch("articles/en/fractions.md")
.then(r=>r.text())
.then(md=>{
    document.getElementById("content").innerHTML=
    marked.parse(md);
});