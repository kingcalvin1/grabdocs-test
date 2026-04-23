import { Selector } from 'testcafe';

fixture('GrabDocs Meeting Test')
    .page('https://grabdocs.com');

test('Login, 2FA, and perform meeting action via Reach', async t => {

    // --- STEP 1: Sign In ---
    const signInBtn = Selector('a,button').withText(/sign in/i);

    if (await signInBtn.exists) {
        await t.click(signInBtn);
    }

    await t.wait(2000);

    // --- STEP 2: Login ---
    const userInput = Selector('input[type="text"], input[type="email"]');
    const passInput = Selector('input[type="password"]');
    const submitBtn = Selector('button').withText(/login|sign in/i);

    if (await userInput.exists && await passInput.exists) {
        await t
            .typeText(userInput, 'ckamara7', { replace: true })
            .typeText(passInput, 'Grablife99!', { replace: true });
    }

    if (await submitBtn.exists) {
        await t.click(submitBtn);
    }

    // --- STEP 3: 2FA PAUSE ---
    await t.debug(); // enter 2FA manually

    // --- STEP 4: Wait for dashboard ---
    await t.wait(5000);

    // --- STEP 5: Click Reach ---
    const reachIcon = Selector('div')
        .withAttribute('class', /.*red.*/i)
        .filterVisible();

    if (await reachIcon.exists) {
        await t.click(reachIcon);
    }

    await t.wait(4000);

    // --- STEP 6: Confirm Reach page ---
    await t.expect(Selector('body').innerText).contains('Reach');

    // --- STEP 7: Open Join Meeting modal ---
    const openJoinModalBtn = Selector('button').withText('Join Meeting');

    if (await openJoinModalBtn.exists) {
        await t.click(openJoinModalBtn);
    }

    // --- STEP 8: Work inside modal ---
    const modal = Selector('div')
        .withText('Join Meeting')
        .filterVisible();

    const meetingIdInput = modal.find('input')
        .withAttribute('placeholder', /meeting id/i);

    const passcodeInput = modal.find('input')
        .withAttribute('placeholder', /passcode/i);

    const joinConfirmBtn = modal.find('button')
        .withText(/^join$/i)
        .filterVisible();

    await t.expect(meetingIdInput.exists).ok({ timeout: 5000 });

    // Fill Meeting ID
    await t
        .click(meetingIdInput)
        .pressKey('ctrl+a delete')
        .typeText(meetingIdInput, '46739554', { paste: true });

    // Fill Passcode
    await t
        .click(passcodeInput)
        .pressKey('ctrl+a delete')
        .typeText(passcodeInput, '06344', { speed: 0.4 });

    await t.wait(1500);

    // --- STEP 9: CLICK CORRECT JOIN BUTTON ---
    await t.click(joinConfirmBtn);

    console.log('Join button clicked');

    // --- STEP 10: Keep open for demo ---
    await t.wait(5000);
});