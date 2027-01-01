const {LoginAssesmentfilePage} = require('./LoginAssesmentfilePage');
const {DashboardPage} = require('./DashboardPage');
const {CheckoutPage} = require('./CheckoutPage');
const {OrderConfirmationPage} = require('./OrderConfirmationPage');
class POManager{
    constructor(page){
    this.page = page;
    this.loginAssesmentfilePage = new LoginAssesmentfilePage(this.page);
    this.dashboardPage = new DashboardPage(this.page);
    this.checkoutPage = new CheckoutPage(this.page);
    this.orderConfirmationPage = new OrderConfirmationPage(this.page);    
    }
    getLoginAssesmentfilePage(){
        return this.loginAssesmentfilePage;
    }
    getDashboardPage(){
        return this.dashboardPage;
    }  
    getCheckoutPage(){
        return this.checkoutPage;
    }
    getOrderConfirmationPage(){
        return this.orderConfirmationPage;
    }
}
module.exports = { POManager };