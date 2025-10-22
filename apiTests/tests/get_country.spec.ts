import fetch from 'node-fetch';

const API_URL = 'https://countries.trevorblades.com/';

test('Fetch Brazil country data successfully', async () => {
  const query = `
    query GetCountry($code: ID!) {
      country(code: $code) {
        name
        native
        capital
        emoji
        currency
        languages {
          code
          name
        }
      }
    }
  `;

  const variables = { code: 'BR' };

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  });

  expect(response.status).toBe(200);

  const json = await response.json();

  expect(json.data.country.name).toBe('Brazil');
  expect(json.data.country.native).toBe('Brasil');
  expect(json.data.country.capital).toBe('Brasília');
  expect(json.data.country.emoji).toBe('🇧🇷');
  expect(json.data.country.currency).toBe('BRL');
  expect(json.data.country.languages[0].code).toBe('pt'); 
  expect(json.data.country.languages[0].name).toBe('Portuguese');
});


test('Return null for unknown country code', async () => {
const nullQuery = `
    query GetCountry($code: ID!) {
      country(code: $code) {
        name
      }
    }
  `;

//look into this more, unsure if this is the best way to make an invalid query
  const variables = { code: 'zz' };

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query: nullQuery, variables }),
  });

  const json = await response.json();

 expect(json.data.country).toBeNull(); 
 expect(json.errors).toBeUndefined(); 
});

//with more time i would split this file down to have queries in their own file for scalability