const form=document.querySelector("form");
const input=document.querySelector("#searchbox") ;
const content=document.querySelector("#content");

async function datafetcher(username){
let response = await fetch(`https://api.github.com/users/${username}`);
let data= await response.json();
return data;
}
async function getrepodetail(username){
    let response= await fetch(`https://api.github.com/users/${username}/repos`);
    let repodetail = await response.json();
    return repodetail;
    }
form.addEventListener("submit",async function(e){
e.preventDefault();
const userinput=input.value;
content.innerHTML=`<h2 id = "load">Loading...</h2>`;
const data = await datafetcher(userinput);
if(data.message === "Not Found"){
    content.innerHTML=`<h2 id="error" >User Not Found</h2>`;
    return;
}
const repodetail= await getrepodetail(userinput);
input.value="";
content.innerHTML=`
<div class="card">

    <div class="left">
        <img src="${data.avatar_url}" alt="profile">
    </div>

    <div class="right">

        <div class="top">
            <h2>${data.name}</h2>
            <p>${data.bio}</p>
        </div>

        <div class="middle">

            <div class="stat">
                <h3>${data.followers}</h3>
                <p>Followers</p>
            </div>

            <div class="stat">
                <h3>${data.following}</h3>
                <p>Following</p>
            </div>

            <div class="stat">
                <h3>${data.public_repos}</h3>
                <p>Repos</p>
            </div>

        </div>

        <div class="bottom">
        </div>

    </div>

</div>
`
const bottom =document.querySelector(".bottom");
repodetail.forEach(function(repo){
    bottom.innerHTML+=`
    <a href ="${repo.html_url}" target="_blank">  ${repo.name}</a>
`
})
})





