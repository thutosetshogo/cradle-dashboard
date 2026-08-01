window.onload = async () => {

const robots =
await loadRobots();

const container =
document.getElementById("robotContainer");

robots.slice(0,6).forEach(robot=>{

container.innerHTML += `

<div class="robot-card">

<h3>${robot.name}</h3>

<p>ID: ${robot.id}</p>

<p>Status:
<span class="online">
Online
</span>
</p>

<p>Battery:
${Math.floor(Math.random()*40+60)}%
</p>

<p>Campaign:
Nike Promotion
</p>

<button>

View Robot

</button>

</div>

`;

});

}