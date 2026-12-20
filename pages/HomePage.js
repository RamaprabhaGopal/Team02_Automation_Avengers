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

  async getHomePageTitle() {
     return await this.page.title();
  }


  async getLMSTitleAlignment() {

       const box = await this.lmsTitle.boundingBox();

    return box;
  }

  async getNavigationBarTexts() {

       
    const navigationItems = this.page.locator(
        'button .mat-button-wrapper'
    );

    const actualNavigationTexts =
        (await navigationItems.allTextContents())
        .map(text => text.trim());

    console.log('Actual Navigation Text:', actualNavigationTexts);

    return actualNavigationTexts;

}
async getLMSTitleSpellingAndSpace() {
 // Get actual LMS title
    const actualTitle = await this.lmsTitle.textContent();

    console.log('Actual LMS Title:', actualTitle);

    // Return actual title
    return actualTitle;
  
}
async verifyNavigationBarAlignment() {
// Verify navigation text is visible
    const box = await this.navigationItems.first().boundingBox();

    // Get browser viewport size
    const viewport = this.page.viewportSize();

    if (!box || !viewport) {
        throw new Error('Navigation bar position or viewport not found');
    }

    console.log('Navigation X:', box.x);
    console.log('Navigation Y:', box.y);
    console.log('Viewport Width:', viewport.width);

    // Return position details
    return {
        x: box.x,
        y: box.y,
        viewportWidth: viewport.width
    };
     }

    async verifyHomeIsFirstInNavigationBar() {
   // Get all navigation button texts
    const navigationTexts =
        (await this.navigationItems.allTextContents())
        .map(text => text.trim());

    console.log('Navigation Items:', navigationTexts);

    // Return navigation items
    return navigationTexts;
    }
    async verifyProgramIsSecondInNavigationBar() {
 // Get all navigation button texts
    const navigationTexts =
        (await this.navigationItems.allTextContents())
        .map(text => text.trim());

    console.log('Navigation Items:', navigationTexts);

    // Return navigation items
    return navigationTexts;
}
async verifyBatchIsThirdInNavigationBar() {

    const navigationItems = this.page.locator('button[mat-button]');

    // Get text of the third navigation item
    const batchText = await navigationItems.nth(2).innerText();

    console.log('Third Navigation Item:', batchText);

    // Return the text
    return batchText.trim();
}

async verifyLogoutIsFourthInNavigationBar() {
   
    const navigationItems = this.page.locator('button[mat-button]');

    // Get text of the fourth navigation item
    const logoutText = await navigationItems.nth(3).innerText();

    console.log('Fourth Navigation Item:', logoutText);

    // Return the text
    return logoutText.trim();
}

async verifyWelcomeMessageWithUserNameAndRole() {
     const welcome = this.page.locator('strong')
        .filter({ hasText: 'Welcome' });

    const email = this.page.getByText('sdet.test@gmail.com');

    // Get visibility status
    const welcomeVisible = await welcome.isVisible();
    const emailVisible = await email.isVisible();

    // Return both values
    return {
        welcomeVisible,
        emailVisible
};}

async verifyBarChartForActiveAndInactiveUsers() {
      const barChart = this.page.locator('canvas');

    // Get bar chart visibility status
    const chartVisible = await barChart.first().isVisible();

    console.log('Bar Chart Visible:', chartVisible);

    // Return visibility status
    return chartVisible;
}

async verifyUserCountCard() {
     const userCountCard = this.page.locator('div.value[routerlink="/user"]');

    // Get card visibility
    const cardVisible = await userCountCard.isVisible();

    // Get top section visibility
    const topVisible = await userCountCard.locator('.top').isVisible();

    // Get bottom section text
    const bottomText = await userCountCard.locator('.bottom').innerText();

    console.log('User Count Card Visible:', cardVisible);
    console.log('Top Section Visible:', topVisible);
    console.log('Bottom Text:', bottomText);

    // Return all values
    return {
        cardVisible,
        topVisible,
        bottomText: bottomText.trim()
    };

}

async verifyProgramCountCard() {
    const programCountCard = this.page.locator('div.value[routerlink="/program"]');

    // Get card visibility
    const cardVisible = await programCountCard.isVisible();

    // Get top section visibility
    const topVisible = await programCountCard.locator('.top').isVisible();

    // Get bottom section text
    const bottomText = await programCountCard.locator('.bottom').innerText();

    console.log('Program Count Card Visible:', cardVisible);
    console.log('Top Section Visible:', topVisible);
    console.log('Bottom Text:', bottomText);

    // Return all values
    return {
        cardVisible,
        topVisible,
        bottomText: bottomText.trim()
    };

}

async verifyStaffCountCard() {


       const staffCountCard = this.page.locator('div.value')
        .filter({
            has: this.page.locator('.bottom', { hasText: /^Staff$/ })
        });

    // Get card visibility
    const cardVisible = await staffCountCard.isVisible();

    // Get top section visibility
    const topVisible = await staffCountCard.locator('.top').isVisible();

    // Get bottom section text
    const bottomText = await staffCountCard.locator('.bottom').innerText();

    console.log('Staff Count Card Visible:', cardVisible);
    console.log('Top Section Visible:', topVisible);
    console.log('Bottom Text:', bottomText);

    // Return all values
    return {
        cardVisible,
        topVisible,
        bottomText: bottomText.trim()
    };

}

async verifyBatchCountCard() {

        const batchCountCard = this.page.locator('div.value[routerlink="/batch"]');

    // Get card visibility
    const cardVisible = await batchCountCard.isVisible();

    // Get top section visibility
    const topVisible = await batchCountCard.locator('.top').isVisible();

    // Get bottom section text
    const bottomText = await batchCountCard.locator('.bottom').innerText();

    console.log('Batch Count Card Visible:', cardVisible);
    console.log('Top Section Visible:', topVisible);
    console.log('Bottom Text:', bottomText);

    // Return all values
    return {
        cardVisible,
        topVisible,
        bottomText: bottomText.trim()
    };
}

async verifyStaffDataTable() {

      const staffTable = this.page.locator('mat-table.table-container');

    // Get table visibility
    const tableVisible = await staffTable.isVisible();

    // Get column header texts
    const header0 = await staffTable.locator('mat-header-cell').nth(0).innerText();

    const header1 = await staffTable.locator('mat-header-cell').nth(1).innerText();

    const header2 = await staffTable.locator('mat-header-cell').nth(2).innerText();

    const header3 = await staffTable.locator('mat-header-cell').nth(3).innerText();

    console.log('Staff Table Visible:', tableVisible);
    console.log('Headers:', header0, header1, header2, header3);

    // Return all values
    return {
        tableVisible,
        header0: header0.trim(),
        header1: header1.trim(),
        header2: header2.trim(),
        header3: header3.trim()
    };
}

async verifyStaffTableHeaders() {


    const staffTable = this.page.locator('mat-table.table-container');

    // Get table visibility
    const tableVisible = await staffTable.isVisible();

    // Get all header texts
    const headers = await staffTable.locator('mat-header-cell').allTextContents();

    console.log('Staff Table Visible:', tableVisible);
    console.log('Staff Table Headers:', headers);

    // Return table visibility and headers
    return {
        tableVisible,
        headerCount: headers.length,
        headers: headers.map(text => text.trim())
    };
}

}



