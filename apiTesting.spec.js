const{test,expect}=require('@playwright/test')
test('GET request - fetch users', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/users');
  expect(response.ok()).toBeTruthy(); //response code 200 - response.ok()..if its a success it will return pass

  const body = await response.json();
  expect(body.length).toBeGreaterThan(0); //to ccheck the response body
});

test.only('POST request - Create User', async ({ request }) => {

  const response = await request.post('https://jsonplaceholder.typicode.com/users', {
    data: {
      name: 'John Doe',
      email: 'john@example.com'
    }
  });

  // Validate status code
  expect(response.status()).toBe(201); //201-means created and 200 means sucess

  // Validate response body
  const responseBody = await response.json();
  console.log(responseBody);

  expect(responseBody.name).toBe('John Doe');
});

test('PATCH request - update user', async ({ request }) => {
  const response = await request.patch(
    'https://jsonplaceholder.typicode.com/users/1',
    {
      data: {
        email: 'updatedjohn@example.com'
      }
    }
  );

  expect(response.status()).toBe(200);

  const responseBody = await response.json();
  expect(responseBody.email).toBe('updatedjohn@example.com');
});

test('PUT request - update entire user', async ({ request }) => {
  const response = await request.put(
    'https://jsonplaceholder.typicode.com/users/1',
    {
      data: {
        name: 'John Doe Updated',
        email: 'johnupdated@example.com'
      }
    }
  );

  expect(response.status()).toBe(200);

  const responseBody = await response.json();
  expect(responseBody.name).toBe('John Doe Updated');
  expect(responseBody.email).toBe('johnupdated@example.com');
});



test('DELETE request - delete user', async ({ request }) => {
const response = await request.delete(
'https://jsonplaceholder.typicode.com/users/1'
);

expect(response.status()).toBe(200); 
// Some APIs return 204 (No Content) for successful delete
});