# Customer Registration Test Plan

## Application Overview

Test plan for the customer registration create page at https://kcisuatlocal.kbzms.com/#/general/registration/customer-reg/create-new-customer. The plan covers page load, required fields, tabbed sections, successful submission, validation handling, navigation, and close/cancel behavior from a fresh authenticated session.

## Test Scenarios

### 1. Customer Registration

**Seed:** `tests/seed.spec.ts`

#### 1.1. Page loads correctly with all major sections and actions

**File:** `tests/customer-registration.spec.ts`

**Steps:**
  1. Open the target URL from a fresh authenticated session.
    - expect: The page loads successfully without a blank screen or fatal error.
    - expect: The heading and breadcrumb show the customer registration context.
    - expect: The page displays the Basic Details section, Contact Details tab, Address Details tab, Additional Details section, and the Save and Close buttons.
  2. Verify the top-level navigation controls.
    - expect: A Back to Customer Listing link is visible and clickable.
    - expect: The form area is accessible and the required fields are marked clearly.

#### 1.2. Create a new customer with valid data

**File:** `tests/customer-registration.spec.ts`

**Steps:**
  1. Select a customer type and complete the required fields in Basic Details, including title, full name, identification code, identification number, gender, date of birth, status, and any mandatory status fields.
    - expect: The form accepts the input without blocking or resetting values.
  2. Switch to Contact Details and enter a valid contact code and contact value.
    - expect: The contact details are saved in the form state and the tab switches correctly.
  3. Switch to Address Details and enter the required address information, including address type, street, and country.
    - expect: The address fields are accepted and no duplicate or invalid state is introduced.
  4. Complete any relevant Additional Details fields, then click Save.
    - expect: The submission succeeds and the user sees a success confirmation, a redirect, or an updated customer listing state.
    - expect: A new customer record is created or the system confirms successful registration.

#### 1.3. Validate required fields before submission

**File:** `tests/customer-registration.spec.ts`

**Steps:**
  1. Open a new form session and leave required fields empty.
    - expect: The Save action is blocked or validation messages are displayed for missing mandatory fields.
  2. Attempt to save without completing the required Basic Details fields.
    - expect: The system highlights the missing fields and prevents submission until the required values are provided.
  3. Repeat the check for required contact and address fields.
    - expect: The same validation behavior is applied consistently across tabs.

#### 1.4. Validate field formats and boundary conditions

**File:** `tests/customer-registration.spec.ts`

**Steps:**
  1. Enter invalid values such as an invalid date format, unsupported contact value, or overly long text in free-text fields.
    - expect: The form shows clear validation feedback or rejects the invalid input before submission.
  2. Test minimum and maximum boundary values where applicable, such as short or long identification numbers or names.
    - expect: The system handles the input consistently and does not silently accept malformed values.

#### 1.5. Verify tab navigation and section switching

**File:** `tests/customer-registration.spec.ts`

**Steps:**
  1. Navigate between Basic Details, Contact Details, Address Details, and Additional Details.
    - expect: Each section opens correctly and the correct tab or panel becomes active.
    - expect: The current section is clearly identifiable to the user.
  2. Return to a previously filled section and confirm the entered values remain intact.
    - expect: The entered values persist when switching tabs.

#### 1.6. Verify close and cancel behavior

**File:** `tests/customer-registration.spec.ts`

**Steps:**
  1. Click Close from a partially filled form.
    - expect: The user is either returned to the listing or prompted with a confirmation step, depending on the application behavior.
    - expect: No partial customer record is silently created without user confirmation.
  2. Use the Back to Customer Listing link from the page.
    - expect: The user is navigated back to the customer listing or the previous page as expected.
