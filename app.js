// let game = document.querySelectorAll(".cellule");
let game = document.querySelector(".game-container");
let restart = document.querySelector(".restart");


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

let on = true;
let tableau = board();
 updateDisplay(tableau,game);

game.addEventListener("click",(e)=>{
  //le joueur clique
  //je modifie la case dans ma base avec le symbole du joueur
    if (on){
        if (tableau[getCoord(e)[0]][getCoord(e)[1]].value == ""){
       changeTurn(joueur,robot);
        }
        if (joueur.tour){ 
            updateBoard(tableau, getCoord(e),joueur);
            }
        else{
            updateBoard(tableau, getCoord(e),robot);
        }
         updateDisplay(tableau,game,joueur);
         
        if (checkWin(tableau).win){
            on = false;
            
            console.log("The winner is " + checkWin(tableau).symbole);
        }
       
    }
});



restart.addEventListener("click",reset);

    function reset(){
        tableau = board();
        joueur.tour = true;
        robot.tour = false;
        updateDisplay(tableau,game,joueur);
        on = true;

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
function updateDisplay(board,gameContainer,player){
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
    let turn = document.createElement("div");
    turn.setAttribute("class","turn");
    gameContainer.appendChild(turn);
    turn.textContent = `C'est le tour de ${joueur.tour == false? joueur.symbole : robot.symbole}`

}

function resetBoard(gameContainer){
    if (gameContainer.children.length != 0){
    for (let i = gameContainer.children.length - 1; i >= 0; i--){
        gameContainer.removeChild(gameContainer.children[i]);
    }
}
}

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


//retourne un array [vrai/faux, qui a gagné]
function checkWin(tableau){
    if (checkWinLigne(tableau).win){
        return checkWinLigne(tableau);
    }
    else if (checkWinColumn(tableau).win){
        return checkWinColumn(tableau);
    }
    else if(checkWinDiagonal(tableau).win){
        return checkWinDiagonal(tableau);
    }
    else{
        return {win:false,symbole:""};
    }
}


// 


function checkWinLigne(tableau){

    if (tableau[0][0].value === tableau[0][1].value && tableau[0][0].value === tableau[0][2].value && tableau[0][0].value != ""){
        return {win:true,symbole:tableau[0][0].value};
    }
    else if (tableau[1][0].value === tableau[1][1].value && tableau[1][0].value === tableau[1][2].value && tableau[1][0].value != "" ){
        return {win:true,symbole:tableau[0][0].value};
    }
    else if (tableau[2][0].value === tableau[2][1].value && tableau[2][0].value === tableau[2][2].value && tableau[2][0].value != "" ){
        return {win:true,symbole:tableau[0][0].value};
    }
    
    else{
        return {win:false,symbole:""};
    }
}

function checkWinColumn(tableau){
    if (tableau[0][0].value === tableau[1][0].value && tableau[0][0].value === tableau[2][0].value && tableau[0][0].value != ""){
        return {win:true,symbole:tableau[0][0].value};
    }
    else if (tableau[0][1].value === tableau[1][1].value && tableau[0][1].value === tableau[2][1].value && tableau[0][1].value != "" ){
        return {win:true,symbole:tableau[0][0].value};
    }
    else if (tableau[0][2].value === tableau[1][2].value && tableau[0][2].value === tableau[2][2].value && tableau[0][2].value != "" ){
        return {win:true,symbole:tableau[0][0].value};
    }
    
    else{
        return {win:false,symbole:""};
    }
}

function checkWinDiagonal(tableau){
    if (tableau[0][0].value == tableau[1][1].value && tableau[0][0].value == tableau[2][2].value && tableau[0][0].value != ""){
        return {win:true,symbole:tableau[0][0].value};
    }
    else if (tableau[2][0].value == tableau[1][1].value && tableau[2][0].value == tableau[0][2].value && tableau[2][0].value != "" ){
        return {win:true,symbole:tableau[2][0].value};
    }
    else{
        return {win:false,symbole:""};
    }
}