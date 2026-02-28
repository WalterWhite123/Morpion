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
function Case(empty,x,o,coord){
    this.empty = empty;
    this.x = x;
    this.o = o;
    this.coordX = 0;
    this.coordY = 0;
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
function displayBoard(board,gameContainer){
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
            caseDOM.textContent = displaySymbole(board[row][column]);
            rowDOM.appendChild(caseDOM);
            c++;
        }
        gameContainer.appendChild(rowDOM);
    }
}

// recoit une case et retourne la valeur a dessiner en fonction de sa valeur 
function displaySymbole(cell){
    if (cell.x){return "x"}
    else if (cell.o){return "o"}
    else{return ""};
}



let tableau = board();
 displayBoard(tableau,game);

game.addEventListener("click",(e)=>{
  
   
});



function getCoord(target){
    let rowCoord = parseInt(e.target.getAttribute("class").slice(5,6));
    let columnCoord = parseInt(e.target.getAttribute("class").slice(6,7))
    return [rowCoord,columnCoord];
}

// Permettre au joueur de cliquer 
    //update(tableau)
        //savoir ou le joueur a cliquer
    //checkWin();
    //display(tableau)


    //mettre un event listener sur le gameContainer 
    //créer une fonction pour savoir quelle case a été touchée -> renvoir row et column


    //quand l'user clique sur une case, je sais pas quelle case mettre à jour dans mon tableau