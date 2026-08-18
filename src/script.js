function coloring(colors){
    if(colors.length === 0){
        return 0
    }

    let totalTime = colors.length * 2

    for(let i = 1; i < colors.length; i++){
        if(colors[i] !== colors[i - 1]){
            totalTime += 1
        }
    }
    return totalTime
}

const userInput = prompt("Введите цвета через запятую (например: Red, Blue, Red):")

if(userInput){
    const colorsList = userInput.split(",").map(color => color.trim())
    const result = coloring(colorsList);
    console.log("Результат", result);
    alert("Время" + result + "сек");
}
