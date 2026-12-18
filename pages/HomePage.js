import { expect } from '@playwright/test';

export class HomePage {
  constructor(page) {
   // console.log('Page object:', page);
    this.page = page;
    this.lmsTitle = page.getByText('LMS');
    this.navigationItems = page.locator('.mat-button-wrapper');
  }
   async checkHomePage(){
    await expect(this.page).toHaveURL(
        'https://lms-frontend-hackathon-6dcccb9dd0fa.herokuapp.com/'
    );
  }
  async clickProgramOnNavigation(){
     await this.page.getByText('Program', { exact: true }).click();
  }
  async VerifyProgramPage(){
    await expect(this.page).toHaveURL(
    'https://lms-frontend-hackathon-6dcccb9dd0fa.herokuapp.com/program'
    );    
   }

  async verifyHomePageTitle() {
    await expect(this.page).toHaveTitle(
      'LMS'
    );
  }


  async verifyLMSTitleAlignment() {

    // Check title is visible
    await expect(this.lmsTitle).toBeVisible();

    // Get position of LMS title
    const box = await this.lmsTitle.boundingBox();

    expect(box).not.toBeNull();

    console.log('LMS Title X:', box.x);
    console.log('LMS Title Y:', box.y);

    // Check title is near the top-left corner
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x).toBeLessThan(100);

    expect(box.y).toBeGreaterThanOrEqual(0);
    expect(box.y).toBeLessThan(100);
  }

  async verifyNavigationBarTextSpelling() {

        const navigationItems = this.page.locator(
        'button .mat-button-wrapper'
    );

    const actualNavigationTexts =
        (await navigationItems.allTextContents())
        .map(text => text.trim());

    console.log('Actual Navigation Text:', actualNavigationTexts);

    expect(actualNavigationTexts).toContain('Home');
    expect(actualNavigationTexts).toContain('Program');
    expect(actualNavigationTexts).toContain('Batch');
    expect(actualNavigationTexts).toContain('Logout');


}
async verifyLMSTitleSpellingAndSpace() {

   const expectedTitle = 'LMS - Learning Management System';

    // Locate LMS title
    const lmsTitle = this.page.getByText(
        'LMS - Learning Management System',
        { exact: true }
    );

    // Verify title visibility
    await expect(lmsTitle).toBeVisible();

    // Get actual title text
    const actualTitle = await lmsTitle.textContent();

    console.log('Actual LMS Title:', actualTitle);

    // Verify spelling and spacing
    expect(actualTitle.trim()).toBe(expectedTitle);

}
async verifyNavigationBarAlignment() {

        // Verify navigation text is visible
        await expect(this.navigationItems.first()).toBeVisible();

        // Get navigation button position
        const box = await this.navigationItems.first().boundingBox();

        expect(box).not.toBeNull();

        if (!box) {
            throw new Error('Navigation bar position not found');
        }

        // Get browser viewport size
        const viewport = this.page.viewportSize();

        console.log('Navigation X:', box.x);
        console.log('Navigation Y:', box.y);
        console.log('Viewport Width:', viewport.width);

        // Verify navigation is at the top
        expect(box.y).toBeLessThan(100);

        // Verify navigation is on the right side
        expect(box.x).toBeGreaterThan(viewport.width / 2);
    }

    async verifyHomeIsFirstInNavigationBar() {

        // Get all navigation button texts
        const navigationTexts =
            (await this.navigationItems.allTextContents())
            .map(text => text.trim());

        console.log('Navigation Items:', navigationTexts);

        // Verify Home is the first navigation item
        expect(navigationTexts[0]).toBe('Home');
    }
    async verifyProgramIsSecondInNavigationBar() {

    // Get all navigation button texts
    const navigationTexts =
        (await this.navigationItems.allTextContents())
        .map(text => text.trim());

    console.log('Navigation Items:', navigationTexts);

    // Verify Program is in the second position
    expect(navigationTexts[1]).toBe('Program');
}
async verifyBatchIsThirdInNavigationBar() {
       const navigationItems = this.page.locator('button[mat-button]');

    await expect(navigationItems.nth(2)).toHaveText('Batch');
}

async verifyLogoutIsFourthInNavigationBar() {
    const navigationItems = this.page.locator('button[mat-button]');

    await expect(navigationItems.nth(3)).toHaveText('Logout');
}

async verifyWelcomeMessageWithUserNameAndRole() {
     const welcome = this.page.locator('strong')
        .filter({ hasText: 'Welcome' });

    const email = this.page.getByText('sdet.test@gmail.com');

    await expect(welcome).toBeVisible();
    await expect(email).toBeVisible();
}

async verifyBarChartForActiveAndInactiveUsers() {
    const barChart = this.page.locator('canvas');

    await expect(barChart.first()).toBeVisible();
}

async verifyUserCountCard() {
  const userCountCard = this.page.locator('div.value[routerlink="/user"]');

    await expect(userCountCard).toBeVisible();

    await expect(userCountCard.locator('.top')).toBeVisible();

    await expect(userCountCard.locator('.bottom')).toHaveText('User');
}

async verifyProgramCountCard() {

    const programCountCard = this.page.locator('div.value[routerlink="/program"]');

    await expect(programCountCard).toBeVisible();

    await expect(programCountCard.locator('.top')).toBeVisible();

    await expect(programCountCard.locator('.bottom')).toHaveText('Programs');
}

async verifyStaffCountCard() {


    const staffCountCard = this.page.locator('div.value')
        .filter({ has: this.page.locator('.bottom', { hasText: /^Staff$/ }) });

    await expect(staffCountCard).toBeVisible();

    await expect(staffCountCard.locator('.top')).toBeVisible();

    await expect(staffCountCard.locator('.bottom')).toHaveText('Staff');
}

async verifyBatchCountCard() {

    const batchCountCard = this.page.locator('div.value[routerlink="/batch"]');

    await expect(batchCountCard).toBeVisible();

    await expect(batchCountCard.locator('.top')).toBeVisible();

    await expect(batchCountCard.locator('.bottom')).toHaveText('Batches');
}

async verifyStaffDataTable() {

    const staffTable = this.page.locator('mat-table.table-container');

    await expect(staffTable).toBeVisible();

    await expect(staffTable.locator('mat-header-cell').nth(0)).toHaveText('#');

    await expect(staffTable.locator('mat-header-cell').nth(1)).toHaveText('First Name');

    await expect(staffTable.locator('mat-header-cell').nth(2)).toHaveText('Last Name');

    await expect(staffTable.locator('mat-header-cell').nth(3)).toHaveText('Phone');
}

async verifyStaffTableHeaders() {

    const staffTable = this.page.locator('mat-table.table-container');

    await expect(staffTable).toBeVisible();

    const headers = staffTable.locator('mat-header-cell');

    await expect(headers).toHaveCount(4);

    await expect(headers.nth(0)).toHaveText('#');
    await expect(headers.nth(1)).toHaveText('First Name');
    await expect(headers.nth(2)).toHaveText('Last Name');
    await expect(headers.nth(3)).toHaveText('Phone');
}

}



