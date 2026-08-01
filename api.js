const API =
"https://jsonplaceholder.typicode.com/users";

async function loadRobots(){

const response =
await fetch(API);

const data =
await response.json();

return data;

}