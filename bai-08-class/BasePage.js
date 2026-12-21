// export trước class: cho phép file khác lấy class này
export class BasePage {  //phải có từ khóa export trc class thì mơi lấy dc
  constructor(page, path) {
    this.page = page;
    this.url = `https://crm.anhtester.com${path}`;
  }

  open() {
    this.page.goto(this.url);
  }

  getTitle() {
    return this.page.title();
  }
}