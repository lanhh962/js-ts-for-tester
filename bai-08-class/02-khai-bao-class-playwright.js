class PlaywrightHelper{
    constructor(page){
        this.page = page;
    }

    clickElement(locator){
        //Xử lý clicl vào element
    }

    fillInput(locator, text){
        //XLY khi điền gtri vào input
    }

    selectOption(locator, option){
        //XLY khi chọn option trong select
    }
}

const PlaywrightHelper = new PlaywrightHelper(page);
PlaywrightHelper.clickElement();
