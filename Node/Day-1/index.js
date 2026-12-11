import http from 'http'
import { greet } from './greet.js'
import { add } from './math.js'
import { checkNum } from './number.js'
import { sub, mutiply } from './calculator.js'


const port = 3000
const app = http.createServer()
app.listen(port, () => {
    console.log (`Welcome to Node.js!`)

    console.log (`Addition = ${add(10,5)}`)
    console.log (checkNum(7))

    console.log (`Hello ${greet('Arun')}`)
    console.log (`Multiply = ${mutiply(2, 3)}`)
    console.log (`Subtract = ${sub(2, 1)}`)
})