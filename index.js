// looking into a formular that says if you have a screen and you want to display a 3D point on it you use this formular
// (x,y,z)
// x' = x/z
// y' = y/z

const BACKGROUND = "#101010"
const FOREGROUND = "purple"

console.log(game)
game.width = 800
game.height = 800
const ctx = game.getContext("2d")
console.log(ctx)

function clear(){
    ctx.fillStyle = BACKGROUND
    ctx.fillRect(0,0,game.width,game.height)
}

function point({x,y}){
    const s = 20;  
    ctx.fillStyle = FOREGROUND
    ctx.fillRect(x - s/2,y - s/2,s,s)
}

// a function to connect the points with a line
function line(p1,p2){
    ctx.lineWidth = 3
    ctx.strokeStyle = FOREGROUND
    ctx.beginPath();
    ctx.moveTo(p1.x,p1.y);
    ctx.lineTo(p2.x,p2.y); 
    ctx.stroke();
}

function screen(p){
    // -1..1 => 0..2 => 0..1 => 0..w
    return{
        x: (p.x + 1)/2 * game.width,
        y: (1-(p.y + 1)/2) * game.height
    }
}

function project({x,y,z}) {
    return{
        x: x/z,
        y: y/z
        
    }
}


function translate_z({x,y,z}, dz){
    return{
        x, y, z: z + dz
    }
}

// rotate around y axis so we'll rotate on x z plane
function rotate_xz({x,y,z}, angle){
    // How do you rotate a vector
    /*
    To rotate a vector in 2D space for (x,y) and an angle 0
    x' = cos0 - sin0 * x
    y'   sin0   cos0   y
    x' = x cos0 -y sin0
    y' = x sin0 + y cos0
    */
    const cosine = Math.cos(angle);
    const sine = Math.sin(angle);
    
    return{
        x : x*cosine - z*sine,
        y,
        z : x*sine + z*cosine
    }
}

const vs = [
    // a plane infront of us
    {x:  0.25, y:  0.25, z:  0.25},
    {x: -0.25, y:  0.25, z:  0.25},
    {x: -0.25, y: -0.25, z:  0.25},
    {x:  0.25, y: -0.25, z:  0.25},    

    // a plane behind us
    {x:  0.25, y:  0.25, z: -0.25},
    {x: -0.25, y:  0.25, z: -0.25},
    {x: -0.25, y: -0.25, z: -0.25},
    {x:  0.25, y: -0.25, z: -0.25},    
]

// faces
const fs = [
    // each individual face is going to be another array of indices to connect as a polygon
    [0,1,2,3],
    [4,5,6,7],
    [0,4],
    [1,5],
    [2,6],
    [3,7]
]

const FPS = 60;
let dz = 1;
let angle = 0;

function frame(){
    const dt = 1/FPS;
    // dz += 1*dt   
    // angle += 2*Math.PI*dt;
    angle += Math.PI*dt;
    clear()
    // for (const v of vs){
    //     point(screen(project(translate_z(rotate_xz(v,angle), dz))))
    // }
    for (const f of fs){
        // 0 1 2 3 
        for (let i = 0; i < f.length; ++i ){
            const a = vs[f[i]];
            const b = vs[f[(i+1)%f.length]];
            line(
                screen(project(translate_z(rotate_xz(a,angle), dz))),
                screen(project(translate_z(rotate_xz(b,angle), dz)))
            )
            // const c = vs[f[i]];
            // const d = vs[f[i]];
        }
    }
    setTimeout(frame, 1000/FPS);
}

setTimeout(frame, 1000/FPS);
