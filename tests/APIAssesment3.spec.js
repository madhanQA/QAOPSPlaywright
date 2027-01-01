const { test, expect } = require('../Util/APIAssesmentFixtures.js');

test('newly created event should appear on the events page', async ({ authenticatedPage, createEvent }) => {
  await authenticatedPage.goto('https://eventhub.rahulshettyacademy.com/events');
  await expect(authenticatedPage.getByText(createEvent.title)).toBeVisible();
})