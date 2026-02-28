// let game = document.querySelectorAll(".cellule");
let game = document.querySelector(".game-container");



let joueur = {
    symbole:"X",
    tour:true,
    win:false,
}

let robot = {
    symbole:"O",
    tour:false,
    win:false,
}

//classe de type de case 
function Case(value){
    this.value = "";
   
}

//créer un tableau de deux dimensions avec des element de type case 
function board(){
    let array = [];
    let row = -1;
    let column = 0;
    let aCase;
    for (let nbCase = 0; nbCase < 9; nbCase++){
        
        if (nbCase % 3 == 0){
            array.push([]);
            row++;
            column = 0;
        }
        array[row][column] = new Case(true,false,false);
        column++;
    }
    return array;
}

//affiche le board dans l'html
function updateDisplay(board,gameContainer){
    resetBoard(gameContainer)
    let rowDOM;
    let caseDOM;
    let c = 0; //coordonneés
    for (let row = 0; row < board[0].length; row++){
        rowDOM = document.createElement("div");
        rowDOM.setAttribute("class","row");
        for (let column = 0;column < board[0].length;column++){
            caseDOM = document.createElement("div");
            caseDOM.setAttribute("class",`case ${row}${column}`);
            //dessiner le symbole
            caseDOM.textContent = board[row][column].value;
            rowDOM.appendChild(caseDOM);
            c++;
        }
        gameContainer.appendChild(rowDOM);
    }
}

function resetBoard(gameContainer){
    if (gameContainer.children.length != 0){
    for (let i = gameContainer.children.length - 1; i >= 0; i--){
        gameContainer.removeChild(gameContainer.children[i]);
    }
}
}

// recoit une case et retourne la valeur a dessiner en fonction de sa valeur 
// function displaySymbole(cell){
//     if (cell.coordX){return "X"}
//     else if (cell.coordY){return "O"}
//     else{return ""};
// }



let tableau = board();
 updateDisplay(tableau,game);


game.addEventListener("click",(e)=>{
  //le joueur clique
  //je modifie la case dans ma base avec le symbole du joueur
  if (tableau[getCoord(e)[0]][getCoord(e)[1]].value == ""){
       changeTurn(joueur,robot);

   }
   if (joueur.tour){ 
    updateBoard(tableau, getCoord(e),joueur);
    }
   else{
    updateBoard(tableau, getCoord(e),robot);
   }
   
   console.log(tableau);
   updateDisplay(tableau,game);
});



//recoit la grille de jeu, les coordonées ou le joueur à jouer, et le joueur cad la personne ou le robot qui a jouer 
function updateBoard(board,coordCase,joueur){
    let row = coordCase[0];
    let column = coordCase[1];
    if (board[row][column].value == "")
        board[row][column].value = joueur.symbole;
}
//recoit le paramètre d'event et renvoie les coordonées dans un array
function getCoord(e){
    let rowCoord = parseInt(e.target.getAttribute("class").slice(5,6));
    let columnCoord = parseInt(e.target.getAttribute("class").slice(6,7));
    return [rowCoord,columnCoord];
}
//change le tour d'un joueur
function changeTurn(joueur,robot){
    if (joueur.tour){ joueur.tour = false}else{joueur.tour = true} ;
    if (robot.tour){robot.tour = false}else{robot.tour = true};
}
//game(){ updateTab(), checkWin(), displayTab()};









// Permettre au joueur de cliquer 
    //update(tableau)
    //checkWin();
    //display(tableau)


    //mettre un event listener sur le gameContainer 
    //créer une fonction pour savoir quelle case a été touchée -> renvoir row et column


    //quand l'user clique sur une case, je sais pas quelle case mettre à jour dans mon tableau