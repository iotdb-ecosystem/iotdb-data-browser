'use strict'


var legacyRestful = require('../renderer/legacyrestful.js')

var tr = new legacyRestful("121.36.56.117","6041","root","msl110918")

tr.rawSql('select * from dianli1.node_7').then(a =>
    console.log(a)
)
