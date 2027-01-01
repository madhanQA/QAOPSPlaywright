Feature: E2E scenario for E-commerce site
@Regression
Scenario: Place an order and verify the order confirmation
Given Successfully logged in to the E-commerce site with "madhan.dhanapandiyan.mdu@gmail.com" and "Welcome@123"
When Add a "ZARA COAT 3" to the shopping cart
And Enter shipping details with CVV, Name and country "012", "Kamal", "India"
Then Place the order