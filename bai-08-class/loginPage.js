// phải dùng từ khóa imporrt để lấy từ 1 file khác
import { BasePage } from './BasePage.js';

class LoginPage{
  constructor(page) {
    this.emailLabel = 'Email Address';
    this.passwordLabel = 'Password';
    this.loginButtonName = 'Login';
  }

  login(email, password) {
    const basePage = new BasePage ("page", "https://anhtester.com/");
    this.page.fill(this.emailLabel, email);
    this.page.fill(this.passwordLabel, password);
    this.page.click(this.loginButtonName);
  }
}