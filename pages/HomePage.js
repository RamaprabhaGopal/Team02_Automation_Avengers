import { expect } from '@playwright/test';

export class HomePage {
  constructor(page) {
   this.page = page;
  }
  // async checkHomePage(){
  //   await expect(this.page).toHaveURL(
  //       'https://lms-frontend-hackathon-6dcccb9dd0fa.herokuapp.com/'
  //   );
  // }
  // async clickProgramOnNavigation(){
  //    await this.page.getByText('Program', { exact: true }).click();
  // }
  // async VerifyProgramPage(){
  //   await expect(this.page).toHaveURL(
  //   'https://lms-frontend-hackathon-6dcccb9dd0fa.herokuapp.com/program'
  //   );    
  //  }
}