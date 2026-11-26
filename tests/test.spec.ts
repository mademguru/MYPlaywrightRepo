
import { test, expect } from '@playwright/test';


console.log(1);

test.beforeEach(async ({ page }) => {
  console.log('Before each test');
  console.log(2);
});

test('example test', async ({ page }) => {
  console.log('Running test');
  console.log(3);
});

console.log(4);


console.log(5);

