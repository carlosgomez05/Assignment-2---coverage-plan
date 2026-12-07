import { test, expect } from '@playwright/test';

// Warren's AI-assisted UI test set (two-member AI testing rule: this suite was
// created separately from the team's guest-journey suite so the two can be
// compared; see docs/AI_TESTING_COMPARISON.md).
//
// Focus: the patron journey - register, book as a signed-in patron, book for
// someone else, change and cancel from "My appointments".
// Every test registers its own unique patron and books on its own future
// Friday, so tests are independent of each other and of the guest suite.

// Next occurrence of a weekday (1 = Monday ... 6 = Saturday). When today is
// already that weekday, jump to next week so the slot is always in the future.
const nextWeekday = (day, weeksAhead = 0) => {
  const d = new Date();
  const offset = (day - d.getDay() + 7) % 7 || 7;
  d.setDate(d.getDate() + offset + weeksAhead * 7);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

const uniquePatron = () => ({
  name: 'Warren Patron',
  email: `warren-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}@test.com`,
  password: 'password123',
});

const openFriday = async (page, date) => {
  await page.goto('/');
  await page.locator('#date').fill(date);
  await page.locator('#provider').selectOption({ label: 'Alex Rivera (Barber)' });
  await expect(page.locator('#slots button').first()).toBeEnabled();
};

const slotButton = (page, time) =>
  page.locator('#slots button', { hasText: new RegExp(`^${time}$`) });

const register = async (page, patron) => {
  await page.locator('#aName').fill(patron.name);
  await page.locator('#aEmail').fill(patron.email);
  await page.locator('#aPass').fill(patron.password);
  await page.locator('#register').click();
  await expect(page.locator('#who')).toContainText('Signed in as');
};

const book = async (page, time, attendeeName) => {
  await slotButton(page, time).click();
  if (attendeeName) await page.locator('#name').fill(attendeeName);
  await page.locator('#confirm').click();
};

test('register: patron signs up, books, and sees the appointment in My appointments', async ({ page }) => {
  // Arrange
  await openFriday(page, nextWeekday(5));
  await register(page, uniquePatron());

  // Act
  await book(page, '09:00');

  // Assert
  await expect(page.locator('#bookMsg')).toContainText('Booked');
  await expect(page.locator('#list')).toContainText('09:00');
  await expect(page.locator('#list')).toContainText('Warren Patron');
});

test('change: patron moves a booking to another slot and the old slot frees', async ({ page }) => {
  // Arrange
  await openFriday(page, nextWeekday(5, 1));
  await register(page, uniquePatron());
  await book(page, '09:00');
  await expect(page.locator('#bookMsg')).toContainText('Booked');

  // Act: cancel from My appointments, then re-book a different slot
  await page.locator('#list button', { hasText: 'Cancel' }).click();
  await expect(slotButton(page, '09:00')).toBeEnabled();
  await book(page, '09:30');

  // Assert
  await expect(page.locator('#list')).toContainText('09:30');
  await expect(slotButton(page, '09:00')).toBeEnabled();
  await expect(slotButton(page, '09:30')).toBeDisabled();
});

test('book for another: patron books for a friend and the friend name is kept', async ({ page }) => {
  // Arrange
  await openFriday(page, nextWeekday(5, 2));
  await register(page, uniquePatron());

  // Act: overwrite the prefilled attendee name with the friend's name
  await book(page, '10:00', 'Friend of Warren');

  // Assert
  await expect(page.locator('#bookMsg')).toContainText('for Friend of Warren');
  await expect(page.locator('#list')).toContainText('Friend of Warren');
});

test('cancel: patron cancels from My appointments and the slot is freed', async ({ page }) => {
  // Arrange
  await openFriday(page, nextWeekday(5, 3));
  await register(page, uniquePatron());
  await book(page, '11:00');
  await expect(page.locator('#bookMsg')).toContainText('Booked');
  await expect(page.locator('#list')).toContainText('11:00');

  // Act
  await page.locator('#list button', { hasText: 'Cancel' }).click();

  // Assert
  await expect(page.locator('#list')).toContainText('Nothing booked yet.');
  await expect(slotButton(page, '11:00')).toBeEnabled();
});
