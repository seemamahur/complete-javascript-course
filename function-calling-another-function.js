


const cutFruitPieces = function (fruits){
  return fruits * 4;
}




const fruitProcesor = function (apple, oranges){
    const applePieces = cutFruitPieces(apple);
    const appleOranges = cutFruitPieces(oranges);

    const juice = `Juice with ${applePieces} pieces of apples and ${appleOranges} oranges.`;
    return juice;

};

console.log(fruitProcesor(2,5));