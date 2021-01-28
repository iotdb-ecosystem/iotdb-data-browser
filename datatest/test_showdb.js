'use strict'


var legacyRestful = require('../renderer/legacyrestful.js')

var tr = new legacyRestful("121.36.56.117","6041","root","msl110918",1)

tr.testConnect().then(a =>
    console.log(a)
)
tr.showDatabases().then(a =>
    console.log(a)
)
