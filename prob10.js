function PingPong() {
    for (let i = 1; i <= 20; i++) {

        
        if (i%3 == 0 && i%5 == 0) {
            console.log('PingPong')
            // console.log(i)
        }
        else if (i % 3 == 0) {
            console.log('Ping')
            // console.log(i)
        }
        else if (i % 5 == 0) {
            console.log('Pong')
            // console.log(i)
        }
        
        else {
            console.log(i)
        }
    }
}

PingPong()