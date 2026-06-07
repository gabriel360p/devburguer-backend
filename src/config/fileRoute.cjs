const { resolve } = require('node:path'); //um modulo interno do node para informar caminhos/diretórios
const express = require('express'); //um modulo interno do node para informar caminhos/diretórios

const uploadPath =resolve(__dirname,'..','..','uploads')
const fileRouteConfig = express.static(uploadPath)

module.exports = fileRouteConfig;
 