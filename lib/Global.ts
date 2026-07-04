//To provide test dat and objects related to whole application
import {Page} from "@playwright/test";
export class Global {
    constructor(public page: Page) {
        this.page = page;
    }
    //********Test Data */
    public url: string = "https://ctcorphyd.com/SureshIT/login.php";
    public username : string = "sureshit";
    public password : string = "sureshit";
    // objects and elements related to whole application
    public textbox_loginname: string = "//input[@name='txtUserName']";
    public textbox_password: string = "//input[@name='txtPassword']";
    public button_login: string = "//input[@name='Submit']";
    public link_logout: string = "//a[text()='Logout']";
} 