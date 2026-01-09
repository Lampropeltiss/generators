import Character from "./baseHero";
import Team from "./team";

const characters = [
    ['FirstHero', 'Zombie', 20, 0, 2, 250],
    ['SecondHero', 'Magician', 20, 0, 20],
    ['OtherHero', 'Bowman', 10, 10],
];
const myTeam = new Team;
let charactersToAdd = [];
characters.forEach((character) => {
    charactersToAdd.push(new Character(...character));
})
myTeam.addAll(charactersToAdd);

console.log(myTeam.team);

for (let item of myTeam.team) {
    console.log(item);
}