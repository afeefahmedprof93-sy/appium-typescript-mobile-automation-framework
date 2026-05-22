export async function tapByAccessibilityId(id: string): Promise<void> {
  await $(`~${id}`).click();
}

export async function hideKeyboardIfVisible(): Promise<void> {
  try {
    await driver.hideKeyboard();
  } catch {
    // Keyboard is already hidden on some devices/emulators.
  }
}

export async function swipeHorizontal(direction: 'left' | 'right'): Promise<void> {
  const { width, height } = await driver.getWindowSize();
  const y = Math.round(height * 0.5);
  const startX = direction === 'left' ? Math.round(width * 0.85) : Math.round(width * 0.15);
  const endX = direction === 'left' ? Math.round(width * 0.15) : Math.round(width * 0.85);

  await driver.performActions([
    {
      type: 'pointer',
      id: 'finger1',
      parameters: { pointerType: 'touch' },
      actions: [
        { type: 'pointerMove', duration: 0, x: startX, y },
        { type: 'pointerDown', button: 0 },
        { type: 'pause', duration: 250 },
        { type: 'pointerMove', duration: 600, x: endX, y },
        { type: 'pointerUp', button: 0 },
      ],
    },
  ]);
  await driver.releaseActions();
}
