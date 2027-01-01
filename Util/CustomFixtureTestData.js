const base = require('@playwright/test');

exports.test = base.test.extend(
    {
    orderData : {
        userName : "madhan.dhanapandiyan.mdu@gmail.com",
    password : "Welcome@123",
    productName : "iphone 13 pro"
    }
})