class APIUtilis

{
    constructor(apiContext, loginPayLoad)
    {
        this.apiContext = apiContext;
        this.loginPayLoad = loginPayLoad;
    }
    async getToken()
    {
        const baseUrl = "https://rahulshettyacademy.com/api/ecom/auth/login";        
        const loginResponse = await this.apiContext.post(baseUrl, {data: this.loginPayLoad})
        const loginResponseJson = await loginResponse.json();
        const token = loginResponseJson.token;
        console.log(token);
        return token;
    } 
    async createOrder(orderPayLoad)
    {
        let response = {};
        response.token = await this.getToken();      
        const orderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order", {data: orderPayLoad,
   headers:{ "Authorization": response.token,
      "content-type": "application/json",
   }
 })
const orderResponseJson = await orderResponse.json();
console.log(orderResponseJson);
const orderId = orderResponseJson.orders[0];
response.orderId = orderId;
return response;
    }
}
module.exports = {APIUtilis};