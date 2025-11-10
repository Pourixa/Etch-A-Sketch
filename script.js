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








function draw (event)
{
    if (event.target.classList.contains("dd"))
    {
        square = event.target;
        square.style.backgroundColor = "red";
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
                    ,`border: ${INIT_BORDER_SIZE}px solid black ; min-width: ${length}px ; min-height: ${length}px ; flex-shrink: 0;`);
                PAD.appendChild(INIT_DIV);
            }
        }
}

