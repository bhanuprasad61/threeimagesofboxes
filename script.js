let natureData = [
{
image:"https://images.unsplash.com/photo-1501785888041-af3ef285b470",
name:"Card 1",
about:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
},
{
image:"https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
name:"Card 2",
about:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
},
{
image:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
name:"Card 3",
about:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
}
];

let output="";

for(let index in natureData){
output+=`
<div class="card">
<img class="image" src="${natureData[index].image}">
<h3>${natureData[index].name}</h3>
<p>${natureData[index].about}</p>
<button>Read More</button>
</div>
`;
}

document.getElementById("nature").innerHTML = output;