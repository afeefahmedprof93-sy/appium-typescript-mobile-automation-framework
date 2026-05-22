import { expect } from '@wdio/globals';
import { forms } from '../config/test-data.js';
import { formsScreen } from '../screens/forms.screen.js';

describe('Forms', () => {
  it('opens the forms tab and shows text input @smoke', async () => {
    await formsScreen.open();

    await expect(formsScreen.textInput).toBeDisplayed();
  });

  it('reflects typed text in the result label @smoke', async () => {
    await formsScreen.open();
    await formsScreen.enterText(forms.sampleText);

    await expect(formsScreen.inputResult).toHaveText(forms.sampleText);
  });

  it('updates the result label after replacing text', async () => {
    await formsScreen.open();
    await formsScreen.clearAndEnterText(forms.secondSampleText);

    await expect(formsScreen.inputResult).toHaveText(forms.secondSampleText);
  });

  it('toggles the form switch', async () => {
    await formsScreen.open();
    const initialText = await formsScreen.switchText.getText();

    await formsScreen.switch.click();

    await expect(formsScreen.switchText).not.toHaveText(initialText);
  });
});
