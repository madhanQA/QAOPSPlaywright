Feature: Invalid login scenario for E-commerce2 site
@InvalidLogin
Scenario: Invalid login and verify the error message
Given Navigate to the E-commerce2 site with invalid credentials "madhan@test.com" and "Welcome@123"
Then Verify the error message for invalid login