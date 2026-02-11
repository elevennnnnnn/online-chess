

function draw() {
    const canvas = document.getElementById("canvas");
    const ctx = canvas.getContext("2d");

    // The whole board is 512x512 to start
    // 512/8=64
    // fillRect() draws a rectangle starting from (x, y) as the TOP LEFT corner of the rectangle.
    // Therefor, if each square is 64 pixels wide, x and y need to be 64 apart from each iteration.
    // let it be known that this code took an hour to figure out. im very smart
    
    for (let x=0; x<8; x++) {
        for (let y=0; y<8; y++) {
            if (y % 2 == x % 2) {
                ctx.fillStyle = "#decb98"
                ctx.fillRect(x*64, y*64, 64, 64)
            } else {
                ctx.fillStyle = "#332604"
                ctx.fillRect(x*64, y*64, 64, 64)
            }
        }     
    }



//     for (let x = 0; x < 8; x++) {



//         for (let y = 0; y < 8; y++) {

//             if (y % 2 == 0 && x % 2 == 0) {
                
//                 ctx.fillStyle = "brown";
//                 ctx.fillRect(x*64, y*64, 64, 64);

//             }
            
//         }
//     }
    
}

draw();
