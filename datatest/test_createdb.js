'use strict'


var legacyRestful = require('../renderer/legacyrestful.js')

var tr = new legacyRestful("121.36.56.117","6041","root","msl110918")

tr.createDatabase('nodeadd2',true,1000,true).then(a =>
    console.log(a)
)
