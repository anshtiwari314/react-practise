async function sleep(time){
    return await  new Promise(resolve=>setTimeout(resolve,time))
}

async function sleep(time){
    return await  new Promise(resolve=>setTimeout(resolve,time))
}

async function func(){
    console.time("timer")
    await sleep(5000)
    console.timeEnd("timer")
}


func()
