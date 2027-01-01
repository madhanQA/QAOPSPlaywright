const {test, expect} = require('@playwright/test');

test('Create and book a event', async ({page}) =>    
{
await page.goto('https://eventhub.rahulshettyacademy.com/login');
await page.locator(".flex .rounded-xl").first().waitFor();
await page.getByRole("link", {name:"Register"}).click();
const email = "tester23@orkut.com";
const password = "Welcome@123";
const repeatPassword = "Welcome@123";
await page.locator("#register-email").fill(email);
await page.getByPlaceholder("Min 8 chars, uppercase, number & symbol").fill(password);
await page.getByPlaceholder("Repeat your password").fill(repeatPassword);
await page.getByRole("button").click();
await page.getByTestId('nav-events').click();
await page.getByRole("button", {name: "Add New Event"}).click();
const eventName = "Diwali festival";
const eventCategory = "Festival"
const eventCity = "Madurai";
const eventAddress = "Complex, Madurai";
const eventDateTime = "2026-11-19T10:00";
const eventPrice = "250";
const eventSeats = "1000";
await page.getByPlaceholder("Event title").fill(eventName);
await page.getByLabel("Category*").selectOption(eventCategory);
await page.locator("#city").fill(eventCity);
await page.getByPlaceholder("Venue name & address").fill(eventAddress);
await page.getByRole('textbox', { name: 'Event Date & Time*' }).fill(eventDateTime);
await page.getByPlaceholder("0.00").fill(eventPrice);
await page.locator("#total-seats").fill(eventSeats);
await page.locator("#add-event-btn").click();
const eventMessage = page.getByText('Event created!');
await expect(eventMessage).toBeVisible();
console.log(await eventMessage.textContent());
await page.getByTestId('nav-events').click();
const productName = page.getByRole('article').filter({ hasText: eventName });
const readAvailableSeatCount = async () => {
    const productText = await productName.innerText();
    const seatCountMatch = productText.match(/\b(\d+)\s+seats available\b/i);
    return seatCountMatch ? Number(seatCountMatch[1]) : null;
};
await expect(productName).toBeVisible();
await expect.poll(readAvailableSeatCount).not.toBeNull();
const countBeforeBooking = await readAvailableSeatCount();
console.log(countBeforeBooking);
await productName.locator("#book-now-btn").click();
const name = "Madhan Raj";
const phoneNumber = "9876543210"; 
await page.getByLabel("Full Name").fill(name);
await page.getByLabel("Email").fill(email);
await page.getByLabel("Phone Number").fill(phoneNumber);
await page.locator("#confirm-booking").click();
await expect(page.locator(".text-xl")).toHaveText("Booking Confirmed! 🎉");
const bookingRef = await page.locator(".booking-ref").innerText();
await page.getByRole("button", {name: "View My Bookings"}).click();
await expect(page.locator(".text-3xl")).toHaveText("My Bookings");
await page.locator("#booking-card").first().waitFor();
const bookingRefBookingPage = page.locator("#booking-card .booking-ref").innerText();
expect(await bookingRefBookingPage).toBe(bookingRef);
console.log(await bookingRefBookingPage);
await page.getByRole("link", {name: "Home"}).click();
const seatBooked = 1;
const expectedSeatsRemaining = countBeforeBooking - seatBooked;
await expect.poll(readAvailableSeatCount).toBe(expectedSeatsRemaining);
const countAfterBooking = await readAvailableSeatCount();
console.log(expectedSeatsRemaining);
console.log(countAfterBooking);
expect(countAfterBooking).toEqual(expectedSeatsRemaining);
})

test("Refund check scenarios for single booking", async({page}) =>
{
const baseUrl = "https://eventhub.rahulshettyacademy.com/login";
const loginUser = "tester23@orkut.com";
const password = "Welcome@123";
await page.goto(baseUrl);
await page.locator("#email").fill(loginUser);
await page.locator("#password").fill(password);
await page.locator("#login-btn").click();
await page.getByTestId('nav-events').click();
await page.getByRole("button", {name: "Add New Event"}).click();
const eventName = "Diwali festival 2";
const eventCategory = "Festival"
const eventCity = "Madurai";
const eventAddress = "Complex, Madurai";
const eventDateTime = "2026-11-19T10:00";
const eventPrice = "250";
const eventSeats = "1000";
await page.getByPlaceholder("Event title").fill(eventName);
await page.getByLabel("Category*").selectOption(eventCategory);
await page.locator("#city").fill(eventCity);
await page.getByPlaceholder("Venue name & address").fill(eventAddress);
await page.getByRole('textbox', { name: 'Event Date & Time*' }).fill(eventDateTime);
await page.getByPlaceholder("0.00").fill(eventPrice);
await page.locator("#total-seats").fill(eventSeats);
await page.locator("#add-event-btn").click();
await page.getByTestId('nav-events').click();
const productName = page.getByRole('article').filter({ hasText: eventName });
const readAvailableSeatCount = async () => {
    const productText = await productName.innerText();
    const seatCountMatch = productText.match(/\b(\d+)\s+seats available\b/i);
    return seatCountMatch ? Number(seatCountMatch[1]) : null;
};
await expect(productName).toBeVisible();
await expect.poll(readAvailableSeatCount).not.toBeNull();
const countBeforeBooking = await readAvailableSeatCount();
console.log(countBeforeBooking);
await productName.locator("#book-now-btn").click();
const name = "Madhan Raj";
const phoneNumber = "9876543210"; 
await page.getByLabel("Full Name").fill(name);
await page.getByLabel("Email").fill(loginUser);
await page.getByLabel("Phone Number").fill(phoneNumber);
await page.locator("#confirm-booking").click();
await expect(page.locator(".text-xl")).toHaveText("Booking Confirmed! 🎉");
const bookingRef = await page.locator(".booking-ref").innerText();
await page.getByRole("button", {name: "View My Bookings"}).click();
await expect(page.locator(".text-3xl")).toHaveText("My Bookings");
await page.locator("#booking-card").first().waitFor();
const bookingCard = page.locator("#booking-card").filter({ hasText: bookingRef });
await expect(bookingCard).toHaveCount(1);
await bookingCard.getByRole("button", { name: "View Details" }).click();
const bookRefInDetailPage = page.locator(".font-mono").nth(1);
await expect(bookRefInDetailPage).toHaveText(new RegExp(`^${eventName[0]}`, "i"));
console.log('First character of booking ref equals first character of event title');
await page.getByRole("button", { name: "Check eligibility for refund?" }).click();
await expect(page.getByRole("status", {name: "Loading"})).toBeVisible();
await expect(page.getByTestId('refund-result')).toContainText("Eligible for refund. Single-ticket bookings qualify for a full refund.");
console.log("Eligible for refund. Single-ticket bookings qualify for a full refund.")
})

test("No refund check scenarios for 3 booking", async({page}) =>
{
const baseUrl = "https://eventhub.rahulshettyacademy.com/login";
const loginUser = "tester23@orkut.com";
const password = "Welcome@123";
await page.goto(baseUrl);
await page.locator("#email").fill(loginUser);
await page.locator("#password").fill(password);
await page.locator("#login-btn").click();
await page.getByTestId('nav-events').click();
await page.getByRole("button", {name: "Add New Event"}).click();
const eventName = "Diwali festival 2";
const eventCategory = "Festival"
const eventCity = "Madurai";
const eventAddress = "Complex, Madurai";
const eventDateTime = "2026-11-19T10:00";
const eventPrice = "250";
const eventSeats = "1000";
await page.getByPlaceholder("Event title").fill(eventName);
await page.getByLabel("Category*").selectOption(eventCategory);
await page.locator("#city").fill(eventCity);
await page.getByPlaceholder("Venue name & address").fill(eventAddress);
await page.getByRole('textbox', { name: 'Event Date & Time*' }).fill(eventDateTime);
await page.getByPlaceholder("0.00").fill(eventPrice);
await page.locator("#total-seats").fill(eventSeats);
await page.locator("#add-event-btn").click();
await page.getByTestId('nav-events').click();
const productName = page.getByRole('article').filter({ hasText: eventName });
const readAvailableSeatCount = async () => {
    const productText = await productName.innerText();
    const seatCountMatch = productText.match(/\b(\d+)\s+seats available\b/i);
    return seatCountMatch ? Number(seatCountMatch[1]) : null;
};
await expect(productName).toBeVisible();
await expect.poll(readAvailableSeatCount).not.toBeNull();
const countBeforeBooking = await readAvailableSeatCount();
console.log(countBeforeBooking);
await productName.locator("#book-now-btn").click();
const name = "Madhan Raj";
const phoneNumber = "9876543210";
await page.getByRole("button", {name: "+"}).click({clickCount: 2});
await page.getByLabel("Full Name").fill(name);
await page.getByLabel("Email").fill(loginUser);
await page.getByLabel("Phone Number").fill(phoneNumber);
await page.locator("#confirm-booking").click();
await expect(page.locator(".text-xl")).toHaveText("Booking Confirmed! 🎉");
const bookingRef = await page.locator(".booking-ref").innerText();
await page.getByRole("button", {name: "View My Bookings"}).click();
await expect(page.locator(".text-3xl")).toHaveText("My Bookings");
await page.locator("#booking-card").first().waitFor();
const bookingCard = page.locator("#booking-card").filter({ hasText: bookingRef });
await expect(bookingCard).toHaveCount(1);
await bookingCard.getByRole("button", { name: "View Details" }).click();
const bookRefInDetailPage = page.locator(".font-mono").nth(1);
await expect(bookRefInDetailPage).toHaveText(new RegExp(`^${eventName[0]}`, "i"));
console.log('First character of booking ref equals first character of event title');
await page.getByRole("button", { name: "Check eligibility for refund?" }).click();
await expect(page.getByRole("status", {name: "Loading"})).toBeVisible();
await expect(page.getByTestId('refund-result')).toContainText("Not eligible for refund.");
console.log("Not eligible for refund. Group bookings (3 tickets) are non-refundable.")
})