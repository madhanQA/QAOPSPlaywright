import { test, expect } from '@playwright/test';

const baseURL = 'https://eventhub.rahulshettyacademy.com';
const apiURL  = 'https://api.eventhub.rahulshettyacademy.com/api';

const user1 = { email: 'tester23@orkut.com', password: 'Welcome@123' };
const user2 = { email: 'tester22@orkut.com', password: 'Welcome@123' };

async function loginAs(page, user) {
  await page.goto(`${baseURL}/login`);
  await page.getByPlaceholder('you@email.com').fill(user.email);
  await page.getByLabel('Password').fill(user.password);
  await page.locator('#login-btn').click();
  await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();
}

test('user 2 sees Access Denied when viewing user 1 booking', async ({ page, request }) => {

  const loginRes = await request.post(`${apiURL}/auth/login`, {
    data: { email: user1.email, password: user1.password },
  });
  expect(loginRes.ok()).toBeTruthy();
  const { token } = await loginRes.json();

  const eventsRes = await request.get(`${apiURL}/events`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  expect(eventsRes.ok()).toBeTruthy();
  const eventsData = await eventsRes.json();
  const eventId = eventsData.data[0].id;

  
  const bookingRes = await request.post(`${apiURL}/bookings`, {
    headers: { Authorization: `Bearer ${token}` },
    data: {
      eventId,
      customerName:  'user1',
      customerEmail: user1.email,
      customerPhone: '9999999999',
      quantity:      1,
    },
  });
  expect(bookingRes.ok()).toBeTruthy();
  const user1BookingId = (await bookingRes.json()).data.id;

  console.log(`User 1 booking created via API. ID: ${user1BookingId}`);

  await loginAs(page, user2);

  await page.goto(`${baseURL}/bookings/${user1BookingId}`, { waitUntil: 'networkidle' });

  await expect(page.getByText('Access Denied')).toBeVisible();
  await expect(page.getByText('You are not authorized to view this booking')).toBeVisible();
});
