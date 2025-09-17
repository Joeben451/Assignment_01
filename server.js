const express = require('express')
const cors = require('cors')
const https = require('https')

const server = express()
const port = 3000

server.use(cors())
server.use(express.json())

let randomUsers = []

function fetchAndStoreUsers(){
    https.get('https://randomuser.me/api/?results=5000', (response) =>{
        let data = ''

        response.on('data', (chunk) =>{
            data += chunk
        })

        response.on('end', () =>{
            try {
                const parsedData = JSON.parse(data)
                randomUsers = parsedData.results
                console.log(`Stored ${randomUsers.length} users`)
            } catch(error) {
                console.log('Failed to parse API response:', error)
            }
        })
    }).on('error', (error) => {
        console.log('Failed to fetch from Random User Generator API', error)
    })
}

server.get('/api/', (req, res) => {
    const results = parseInt(req.query.results) || 1

    if (results < 1 || results > 1000){
        return res.status(400).json({
            error: 'Results must be between 1 and 1000'
        })
    }

    if (randomUsers.length === 0){
        return res.status(503).json({
            error: 'Server is still loading. Please try again later'
        })
    }

    const usersToReturn = randomUsers.slice(0, results)

    res.json({
    results: usersToReturn,
    info: {
        seed: 'random-user',
        results: usersToReturn.length,
        page: 1,
        version: '1.0'
    }
})
})

server.listen(port, () =>{
    console.log(`Server is up and running: http://localhost:${port}`)

    fetchAndStoreUsers()
})