Installation -
npm install 
Ensure you are running Node.js v18+ 
Install playwright: npm init playwright@latest
To run the api tests need tp run the command npx jest get_country.spec.ts


Why I picked these tests?
For the e2e test it was vital to cover core journeys such as navigation and selecting a book. Unfortunately i didnt have time to implement a basket/checkout test. Additonally pagination is esential to test given a lot of errors can occur at boundaries so i ensured that was included.

The API tests I kept simple to assert on basic success. I included a negative test where an invalid country code returns null. This helps ensure the API handles unexpected input gracefully.

 
 I did not automate a lot due to time constraints, i did not focus on modular details such as asserting a star rating was visible as that is not essential to the running of the page and may even be covered by unit tests. If contract tests exsisted for the basket functionality I would have mocked the requests to ensure quick and stable tests when they run in CI/CD pipelines and to reduce duplication within the test triangle. Also, for the API tests I would seperate out GraphQL queries into separate files for maintainability and scaleability.

 As mentioned above, if i was to integrate this into a pipeline i would ensure tests are being run at the right level of the test triangle. I would also ensure tests are being run in parallel to speed up test run time. Additionally, if a log in state is needed i would add this to a beforeEach hook to reduce repeated code execution.