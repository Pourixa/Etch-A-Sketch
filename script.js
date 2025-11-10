const INIT_SIZE = 28; //max= 28
const INIT_LENGTH = 24;  //grid sizes
const INIT_BORDER_SIZE = 0.8; //grid border sizes
const PAD_SIZE = INIT_SIZE * (INIT_LENGTH+INIT_BORDER_SIZE*2)
const PAD = document.querySelector(".pad");

PAD.setAttribute("style",`border: 2px solid black ; max-width: ${PAD_SIZE}px ; max-height: ${PAD_SIZE}px ; flex-shrink: 0;  `);
PAD.addEventListener("mouseover", (e) => draw(e))



function draw (event)
{
    if (event.target.classList.contains("dd"))
    {
        square = event.target
        square.style.backgroundColor = "red";
    }
}


fullGrid(INIT_SIZE)
function fullGrid(size)
{
    for (let j = 1 ; j<= size ; j++)
        {
            for (let i = 1 ; i<= size ; i++ )
            {
                const INIT_DIV = document.createElement("div");
                INIT_DIV.classList.add("dd")
                INIT_DIV.setAttribute("style", `border: ${INIT_BORDER_SIZE}px solid black ; min-width: ${INIT_LENGTH}px ; min-height: ${INIT_LENGTH}px ; flex-shrink: 0;`);
                PAD.appendChild(INIT_DIV);
            }
        }
}

