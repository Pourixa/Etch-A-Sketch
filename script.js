const INIT_SIZE = 16; //max= 28
const INIT_LENGTH = 24;  //grid sizes
const INIT_BORDER_SIZE = 0.8; //grid border sizes


const PAD = document.querySelector(".pad");

PAD.setAttribute("style",`border: 2px solid black ; max-width: ${INIT_SIZE * (INIT_LENGTH+INIT_BORDER_SIZE*2)}px ; max-height: ${INIT_SIZE * (INIT_LENGTH+INIT_BORDER_SIZE*2)}px ; flex-shrink: 0;  `);


fullGrid(INIT_SIZE)



function fullGrid(size)
{
    for (let j = 1 ; j<= size ; j++)
        {
            for (let i = 1 ; i<= size ; i++ )
            {
                const INIT_DIV = document.createElement("div");
                INIT_DIV.setAttribute("style", `border: ${INIT_BORDER_SIZE}px solid black ; min-width: ${INIT_LENGTH}px ; min-height: ${INIT_LENGTH}px ; flex-shrink: 0 ;`);
                PAD.appendChild(INIT_DIV);
            }
        }
}

