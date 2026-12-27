'use strict';
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const BASE_URL = process.env.QA_BASE_URL || 'http://localhost:3000';
const VIDEO_DIR = path.join(__dirname, 'demo-video');
const OUTPUT_NAME = 'demo-loophole.webm';

fs.mkdirSync(VIDEO_DIR, { recursive: true });

async function injectCursor(page) {
  await page.evaluate(() => {
    if (document.getElementById('demo-cursor')) return;
    const cursor = document.createElement('div');
    cursor.id = 'demo-cursor';
    cursor.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 3L19 12L12 13L9 20L5 3Z" fill="white" stroke="black" stroke-width="1.5" stroke-linejoin="round"/>
    </svg>`;
    cursor.style.cssText = `position: fixed; z-index: 999999; pointer-events: none; width: 24px; height: 24px; transition: left 0.1s, top 0.1s; filter: drop-shadow(1px 1px 2px rgba(0,0,0,0.3));`;
    cursor.style.left = '0px';
    cursor.style.top = '0px';
    document.body.appendChild(cursor);
    document.addEventListener('mousemove', (e) => { cursor.style.left = e.clientX + 'px'; cursor.style.top = e.clientY + 'px'; });
  });
}

async function injectSubtitleBar(page) {
  await page.evaluate(() => {
    if (document.getElementById('demo-subtitle')) return;
    const bar = document.createElement('div');
    bar.id = 'demo-subtitle';
    bar.style.cssText = `position: fixed; bottom: 0; left: 0; right: 0; z-index: 999998; text-align: center; padding: 12px 24px; background: rgba(0, 0, 0, 0.75); color: white; font-family: -apple-system, "Segoe UI", sans-serif; font-size: 16px; font-weight: 500; letter-spacing: 0.3px; transition: opacity 0.3s; pointer-events: none;`;
    bar.textContent = '';
    bar.style.opacity = '0';
    document.body.appendChild(bar);
  });
}

async function showSubtitle(page, text) {
  await page.evaluate((t) => {
    const bar = document.getElementById('demo-subtitle');
    if (!bar) return;
    if (t) { bar.textContent = t; bar.style.opacity = '1'; } else { bar.style.opacity = '0'; }
  }, text);
  if (text) await page.waitForTimeout(2500);
}

async function ensureVisible(page, locator, label) {
  const el = typeof locator === 'string' ? page.locator(locator).first() : locator;
  const visible = await el.isVisible().catch(() => false);
  if (!visible) {
    console.error(`REHEARSAL FAIL: "${label}" not found`);
    return false;
  }
  console.log(`REHEARSAL OK: "${label}"`);
  return true;
}

async function moveAndClick(page, locator, label, opts = {}) {
  const { postClickDelay = 1200, ...clickOpts } = opts;
  const el = typeof locator === 'string' ? page.locator(locator).first() : locator;
  const visible = await el.isVisible().catch(() => false);
  if (!visible) {
    console.error(`WARNING: moveAndClick skipped - "${label}" not visible`);
    return false;
  }
  try {
    await el.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    const box = await el.boundingBox();
    if (box) {
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 10 });
      await page.waitForTimeout(400);
    }
    await el.click(clickOpts);
  } catch (e) {
    console.error(`WARNING: moveAndClick failed on "${label}": ${e.message}`);
    return false;
  }
  await page.waitForTimeout(postClickDelay);
  return true;
}

async function typeSlowly(page, locator, text, label, charDelay = 35) {
  const el = typeof locator === 'string' ? page.locator(locator).first() : locator;
  const visible = await el.isVisible().catch(() => false);
  if (!visible) {
    console.error(`WARNING: typeSlowly skipped - "${label}" not visible`);
    return false;
  }
  await moveAndClick(page, el, label);
  await el.fill('');
  await el.pressSequentially(text, { delay: charDelay });
  await page.waitForTimeout(500);
  return true;
}

(async () => {
  const browser = await chromium.launch({ headless: true });

  if (process.argv.includes('--rehearse')) {
    const context = await browser.newContext({ viewport: { width: 360, height: 800 } });
    const page = await context.newPage();
    let allOk = true;
    await page.goto(BASE_URL);
    await injectCursor(page);
    await injectSubtitleBar(page);
    if (!(await ensureVisible(page, 'a:has-text("Test our rule")', "Landing 'Test our rule' button"))) allOk = false;
    await page.click('a:has-text("Test our rule")');
    await page.waitForSelector('textarea', { timeout: 5000 }).catch(() => {});
    if (!(await ensureVisible(page, 'textarea', 'Rule textarea'))) allOk = false;
    await page.fill('textarea', 'Never share your OTP.');
    await page.click('button:has-text("Test our rule")');
    await page.waitForSelector('button:has-text("See results")', { timeout: 15000 });
    if (!(await ensureVisible(page, 'button:has-text("See results")', "Confirm 'See results' button"))) allOk = false;
    await page.click('button:has-text("See results")');
    await page.waitForSelector('a:has-text("Improve my rule")', { timeout: 5000 }).catch(() => {});
    if (!(await ensureVisible(page, 'a:has-text("Improve my rule")', "Results 'Improve my rule' link"))) allOk = false;
    await page.click('a:has-text("Improve my rule")');
    await page.waitForSelector('button:has-text("Confirm this rule")', { timeout: 5000 }).catch(() => {});
    if (!(await ensureVisible(page, 'button:has-text("Confirm this rule")', "Improve 'Confirm this rule' button"))) allOk = false;
    await page.click('button:has-text("Confirm this rule")');
    if (!(await ensureVisible(page, 'a:has-text("Practice a call")', "Improve 'Practice a call' link"))) allOk = false;
    await page.goto(BASE_URL + '/test');
    if (!(await ensureVisible(page, 'button:has-text("Use checklist instead")', 'Checklist "Use checklist instead"'))) allOk = false;
    await page.click('button:has-text("Use checklist instead")');
    if (!(await ensureVisible(page, 'button:has-text("I will never share an OTP")', 'Checklist first item'))) allOk = false;
    if (!(await ensureVisible(page, 'button:has-text("See my results")', "Checklist 'See my results'"))) allOk = false;
    console.log(allOk ? 'REHEARSAL PASSED - all selectors verified' : 'REHEARSAL FAILED - fix selectors before recording');
    await browser.close();
    if (!allOk) process.exit(1);
    return;
  }

  const context = await browser.newContext({
    recordVideo: { dir: VIDEO_DIR, size: { width: 360, height: 800 } },
    viewport: { width: 360, height: 800 }
  });
  const page = await context.newPage();

  try {
    // Step 1 - Landing page
    await page.goto(BASE_URL);
    await injectCursor(page);
    await injectSubtitleBar(page);
    await showSubtitle(page, 'Step 1 - Loophole: test your family scam rule');
    await page.waitForTimeout(3000);
    await moveAndClick(page, 'a:has-text("Test our rule")', "Landing 'Test our rule' button");

    // Step 2 - Rule input
    await injectCursor(page);
    await injectSubtitleBar(page);
    await showSubtitle(page, 'Step 2 - Type your family rule');
    await typeSlowly(page, 'textarea', "Never share your OTP.", 'Rule textarea', 35);
    await page.waitForTimeout(1000);
    await moveAndClick(page, 'button:has-text("Test our rule")', "Rule input 'Test our rule' button");

    // Step 3 - Confirm
    await page.waitForSelector('button:has-text("See results")', { timeout: 15000 });
    await injectCursor(page);
    await injectSubtitleBar(page);
    await showSubtitle(page, 'Step 3 - Confirm what was understood');
    await page.waitForTimeout(2000);
    await moveAndClick(page, 'button:has-text("See results")', "Confirm 'See results' button");

    // Step 4 - Results
    await injectCursor(page);
    await injectSubtitleBar(page);
    await showSubtitle(page, 'Step 4 - Results: attacks stopped, tasks still work');
    await page.waitForTimeout(4000);
    await moveAndClick(page, 'a:has-text("Improve my rule")', "Results 'Improve my rule' link");

    // Step 5 - Improve
    await injectCursor(page);
    await injectSubtitleBar(page);
    await showSubtitle(page, 'Step 5 - Improve your rule with a better one');
    await page.waitForTimeout(2500);
    await moveAndClick(page, 'button:has-text("Confirm this rule")', "Improve 'Confirm this rule' button");
    await page.waitForTimeout(1500);
    await moveAndClick(page, 'a:has-text("Practice a call")', "Improve 'Practice a call' link");

    // Step 6 - Practice
    await injectCursor(page);
    await injectSubtitleBar(page);
    await showSubtitle(page, 'Step 6 - Practice a scam call safely');
    await page.waitForTimeout(4000);
    await showSubtitle(page, '');

    // Step 7 - Privacy and limits
    await page.goto(BASE_URL + '/about');
    await injectCursor(page);
    await injectSubtitleBar(page);
    await showSubtitle(page, 'Privacy: rule text never stored, numbers redacted, call 1930');
    await page.waitForTimeout(4000);
    await showSubtitle(page, '');

  } catch (err) {
    console.error('DEMO ERROR:', err.message);
  } finally {
    await context.close();
    const video = page.video();
    if (video) {
      const src = await video.path();
      const dest = path.join(VIDEO_DIR, OUTPUT_NAME);
      try {
        fs.copyFileSync(src, dest);
        console.log('Video saved:', dest);
      } catch (e) {
        console.error('ERROR: Failed to copy video:', e.message);
        console.error('  Source:', src);
        console.error('  Destination:', dest);
      }
    }
    await browser.close();
  }
})();
