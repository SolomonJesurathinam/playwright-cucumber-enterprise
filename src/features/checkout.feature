Feature: Checkout Functionality

  Background:
    Given I am on the login page
    And I login with "standard_user" and "secret_sauce"

  @smoke @checkout
  Scenario: Purchase an item successfully
    When I add the "Sauce Labs Backpack" to the cart
    Then the cart badge should show "1"
    When I proceed to checkout
    And I fill the checkout form
    #   | firstName | lastName | zip   |
    #   | John      | Doe      | 12345 |
    And I finish the order
    Then I should see the order confirmation message