const express = require('express')
const qrcode = require('qrcode-terminal')
const axios = require('axios')
const {LocalAuth,Client} = require('whatsapp-web.js')

const app = express()
const port = process.env.PORT || 3000;

const client = new Client({
    authStrategy: new LocalAuth({
        clientId:'bot-wa-hendy'
    })
})

client.on('qr', qr => qrcode.generate(qr,{small:true}))
client.on('authenticated', () => console.log('✅ QR berhasil discan, login sukses'))
client.on('ready', () => console.log('🚀 WhatsApp bot siap dipakai!'))

client.initialize()

app.listen(port, () => console.log('server running on port: ',port))