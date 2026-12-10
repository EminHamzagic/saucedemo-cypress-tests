## BUG-1: Checkout Last Name field overwrites First Name (problem_user)
**Severity:** High (blocks checkout)
**Environment:** Chrome, saucedemo.com, user: problem_user

**Steps**
1. Log in as problem_user
2. Add any item to the cart (one that works) and open the cart
3. Click Checkout
4. Type "Jane" in First Name, then "Doe" in Last Name

**Expected:** First Name = Jane, Last Name = Doe
**Actual:** Last Name stays empty, First Name is changed; "Last Name is required" error appears on Continue

**Screenshot:** ![bug1](screenshots/bug1.png)

## BUG-2: All product images show the same dog photo (problem_user)
**Severity:** Medium (products can't be told apart visually)
**Environment:** Chrome, saucedemo.com, user: problem_user

**Steps**
1. Go to https://www.saucedemo.com
2. Log in as problem_user
3. Look at the product images on the inventory page

**Expected:** Each product shows its own image (e.g. the backpack shows a backpack), as it does for standard_user
**Actual:** Every product shows the same photo of a dog, regardless of the product name

**Screenshot:** ![bug2](screenshots/bug2.png)asdas