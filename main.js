class Field{
    constructor(){
        //...
    }
    isFree(cell){
        //...
    }
}

class Piece{
    constructor(color, cell){
        this._color = color;
        this._cell = cell;
    }
    get color() {return this._color;}
    get cell() {return this._cell;}
    get type(){
        throw new "Abstract piece does not have a type";
    }
    toString(){
        return `${this.color}${this.type}${this.cell}`;
    }
    availableTurns(){
        throw new "Abstract piece can't have available turns";
    }

    pathFree(finalCell, field){
        return this.cellsOnPath(finalCell).every(cell => field.isCellFree(cell));
    }

    cellsOnPath(finalCell){
        //...
    }
}

class Cell{
    constructor(column, row){
        if (!Cell.coordsIsOnBoard(column, row)) {
            throw new Error(`Cell coordinates are not on the board (${column}, ${row})`);
        }
        this._column = column;
        this._row = row;
    }

    get column() {return this._column;}
    get row() {return this._row;}

    toString(){
        let columnNames = 'abcdefgh';
        let columnString = columnNames[this._column - 1];
        return `${this.color} ${columnString}${this._row}`;
    }
    static at(cellString){
        let row = Number(cellString[1]);
        let columnNames = 'abcdefgh';
        let column = 1 + columnNames.indexOf(cellString[0].toLowerCase());
        return new Cell(column, row);
    }

    static isOnBoard(cell){
        if (cell.column < 1 || cell.column > 8 || cell.row < 1 || cell.row > 8)
            return false;
        return true;
    }

    static coordsIsOnBoard(column, row ){
        if (column < 1 || column > 8 || row < 1 || row > 8)
            return false;
        return true;
    }
}

class Pawn extends Piece{
    availableTurns(){
        return[];
    }
    get type(){ return 'P'; }
    toString(){ return `P ${this.cell}`; }
}

class Rook extends Piece{
    constructor(...args){
        super(...args);
    }
    availableTurns(){
        let cells = [];
        for (let newRow = 1; newRow <= 8; newRow += 1){
            if (this.cell.row === newRow)
                continue;
            let cell = new Cell(this.cell.column, newRow);
            cells.push(cell);
        }
        for (let newCol = 1; newCol <= 8; newCol += 1){
            if (this.cell.column === newCol)
                continue;
            let cell = new Cell(newCol, this.cell.row);
            cells.push(cell);
        }
        return cells;
    }
    
    get type(){ return 'R'; }
    toString(){ return `R ${this.cell}`; }
}

class Bishop extends Piece{
    availableTurns(){
        return[];
    }
    get type(){ return 'B'; }
    toString(){ return `B ${this.cell}`; }
}

class Knight extends Piece{
    get type(){ return 'N'; }

    availableTurns(){
        let cells = [];
        for (let dx of [-2, -1, 1, 2]){
            for (let dy of [-2, -1, 1, 2]){
                if (Math.abs(dx) + Math.abs(dy) == 3){
                    try{
                        let newCell = new Cell(this.cell.column + dx, this.cell.row + dy);
                        cells.push(newCell);
                    } catch{
                        //console.log(`Was error at: ${this.cell.column + dx}, ${this.cell.row + dy}`);
                    }
                }
            }
        }
        return cells.fillter(cell => Cell.isOnBoard(cell));
    }
    
    cellsOnPath(finalCell){
        return [];
    }
}

class King extends Piece{
    get type(){ return 'K'; }

    availableTurns(){
        let cells = [];
        for (let dx of [-1, 0, 1]){
            for (let dy of [-1, 0, 1]){
                if (dx != 0 || dy != 0){
                    try{
                        let newCell = new Cell(this.cell.column + dx, this.cell.row + dy);
                        cells.push(newCell);
                    } catch{
                        //console.log(`Was error at: ${this.cell.column + dx}, ${this.cell.row + dy}`);
                    }
                }
            }
        }
        return cells.fillter(cell => Cell.isOnBoard(cell));
    }
    

    cellsOnPath(finalCell){
        return [];
    }
}

class Queen extends Piece{
    availableTurns(){
        return[];
    }
    get type(){ return 'Q'; }
    toString(){ return `Q ${this.cell}`; }
}


let main = function(){
   //let piece = new Rook('white', new Cell(1, 1));
   let piece = new Rook('white', Cell.at('A1'));
   for (finalCell of piece.availableTurns()){
        console.log(`${piece} can go to ${finalCell}`);
   };
}