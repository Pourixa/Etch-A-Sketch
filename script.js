const INIT_AMOUNT = 28; //Best amount of squares with the size of 24
const INIT_LENGTH = 24;  //grid sizes
const INIT_BORDER_SIZE = 0.8; //grid border sizes
const PAD_SIZE = INIT_AMOUNT * (INIT_LENGTH+INIT_BORDER_SIZE*2);
const PAD = document.querySelector(".pad");

PAD.setAttribute("style"
    ,`border: 2px solid black ; max-width: ${PAD_SIZE}px ; max-height: ${PAD_SIZE}px ; flex-shrink: 0;  `);
PAD.addEventListener("mouseover", (e) => draw(e))
fullGrid(16);

function newGrid()
{
    amount = Math.round(prompt("How many squares? "))
    if (amount<=0 || amount>100) alert("Invalid value!")
    else
    {
    PAD.innerHTML = ""
    fullGrid(amount)
    }
}

function generateColor()
{
    let R = Math.random();
    let G = Math.random();
    let B = Math.random();
    return [R*255,G*255,B*255,0.1]
}

function draw (event)
{
    if (event.target.classList.contains("dd"))
    {
        square = event.target;
        let RGB = square.style.backgroundColor.slice(square.style.backgroundColor.indexOf("("));
        RGB = RGB.replace("(","").replace(")","").replaceAll(" ","").split(",")
        RGB = RGB.map((i) => Number(i))
        if (RGB.toString() === [255, 255, 255, 0].toString()) {
            color = generateColor()
            square.style.backgroundColor = `rgba(${color[0]} , ${color[1]} , ${color[2]},${color[3]})`
        }
        else
            square.style.backgroundColor = `rgba(${RGB[0]} , ${RGB[1]} , ${RGB[2]},${RGB[3]+0.1})`

        
    }
}


function calculateLength(amount)
{
    return PAD_SIZE/amount - INIT_BORDER_SIZE*2;
}


function fullGrid(amount)
{
    length = calculateLength(amount);
    for (let j = 1 ; j<= amount ; j++)
        {
            for (let i = 1 ; i<= amount ; i++ )
            {
                const INIT_DIV = document.createElement("div");
                INIT_DIV.classList.add("dd");
                INIT_DIV.setAttribute("style"
                    ,`border: ${INIT_BORDER_SIZE}px solid black ; min-width: ${length}px ; min-height: ${length}px ; flex-shrink: 0; background-color: rgba(255, 255, 255,0)`);
                PAD.appendChild(INIT_DIV);
            }
        }
}

