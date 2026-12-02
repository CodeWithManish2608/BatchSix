package pages;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;
import org.openqa.selenium.support.PageFactory;

import utils.ElementsUtils;

public class AccountLogoutPage {

	WebDriver driver;
	ElementsUtils elementUtils;

	public AccountLogoutPage(WebDriver driver) {
		this.driver = driver;
		elementUtils = new ElementsUtils(driver);
		PageFactory.initElements(driver, this);
	}
	
	@FindBy(linkText = "Continue")
	WebElement continueButton;
	
	public void clickOnContinueButton() {
		//continueButton.click();
		elementUtils.clickOnElement(continueButton);

	}

}