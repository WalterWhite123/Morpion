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

// faire un tableau à deux dimensions, qui contient des objets case qui disent si c'est vide ou pas et si y'a un symbole ou pas 
// dessiner ce tableau 

function Case(empty,x,o){
    this.empty = empty;
    this.x = x;
    this.o = o;
}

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

function displayBoard(board,gameContainer){
    let rowDOM;
    let caseDOM;
    for (let row = 0; row < board[0].length; row++){
        rowDOM = document.createElement("div");
        rowDOM.setAttribute("class","row");
        for (let column = 0;column < board[0].length;column++){
            caseDOM = document.createElement("div");
            caseDOM.setAttribute("class","case");
            //dessiner le symbole
            caseDOM.textContent = displaySymbole(board[row][column]);
            rowDOM.appendChild(caseDOM);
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
// Permettre au joueur de cliquer 
// Dessiner un symbole sur la case
// Vérifier si 3 symboles identiques sont alignés
