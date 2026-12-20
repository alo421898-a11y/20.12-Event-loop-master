// Task 5: ticker (Medium)
// Use setInterval and stop it.
//
// - Use setInterval to run a function every 100 ms.
// - The function counts and logs "tick 1", "tick 2", "tick 3".
// - After tick 3, stop the interval with clearInterval. Then log "done".
//
// Expected result:
// tick 1
// tick 2
// tick 3
// done

// your code
let tick=0
const tickId=setInterval(() => {
    

    tick +=1;
    console.log("tick "+tick);

    if (tick ===3){
        clearInterval(tickId)
        console.log('Done')
    }
},1000)