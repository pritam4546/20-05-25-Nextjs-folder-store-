Bilkul Pritam — bahut useful cheez puchhi. Main ab Express/Node ke common response (`res`) methods ko simple Hinglish mein explain karta hoon, saath mein kab use karna chahiye aur chhote code examples bhi dunga. Isse tumko real-world scenario samajh aayega aur yaad bhi rahega.

Note: examples Express style: `app.get(..., (req, res) => { ... })`

1) res.status(code)
- Kya: HTTP status code set karta hai (200, 404, 500, etc.).
- Kab: Jab tum response ka HTTP status specify karna chahte ho (default 200).
- Example:
```js
res.status(404).send("Not Found");
```
- Scenario: Agar resource nahi mila → `res.status(404).json({ error: "User not found" })`.

2) res.send(body)
- Kya: Generic response — string, Buffer, object (object auto->JSON), array, etc.
- Kab: Quick text/html/json responses. Simple use.
- Example:
```js
res.status(200).send("Hello World");
res.send({ ok: true }); // sends JSON
```
- Scenario: Fast API or health-check endpoint.

3) res.json(obj)
- Kya: JSON response bhejta hai and sets Content-Type: application/json.
- Kab: API responses ke liye preferred.
- Example:
```js
res.status(200).json({ userId: 1, name: "Pritam" });
```
- Scenario: REST API returning structured data.

4) res.render(view, data)
- Kya: Server-side template render karta hai (EJS, Pug, Handlebars etc.) and send HTML.
- Kab: When you render HTML from server using a templating engine.
- Example:
```js
// assuming app.set('view engine', 'ejs')
res.render('profile', { user });
```
- Scenario: Traditional server-rendered pages (login page, dashboard HTML).

5) res.redirect(urlOrStatus, url)
- Kya: Client ko redirect karta hai. Agar first arg numeric hai, use as status (e.g., 301) and second is URL.
- Kab: Route moved, after POST redirect to GET, auth redirect.
- Example:
```js
res.redirect('/login');
res.redirect(301, 'https://example.com/new-location');
```
- Scenario: After successful form submission, `res.redirect('/thanks')`.

6) res.cookie(name, value, options)
- Kya: Set HTTP cookie (Set-Cookie header).
- Kab: Session cookies, remember-me tokens, CSRF tokens (if safe).
- Example:
```js
res.cookie('token', jwt, { httpOnly: true, secure: true, maxAge: 24*60*60*1000 });
res.send({ ok: true });
```
- Scenario: After login set auth cookie; use `httpOnly` to prevent JS access.

7) res.clearCookie(name, options)
- Kya: Remove cookie by setting it expired.
- Kab: Logout flow.
- Example:
```js
res.clearCookie('token').redirect('/login');
```

8) res.sendFile(path, options, cb)
- Kya: Send file from disk (sets right headers).
- Kab: When serving specific file (pdf, image) directly.
- Example:
```js
res.sendFile(path.join(__dirname, 'files', 'report.pdf'));
```
- Scenario: File download page, serve attachments.

9) res.download(path, filename?, options?, cb?)
- Kya: Like sendFile but forces "attachment" download and can set filename.
- Kab: When you want user to download file rather than display inline.
- Example:
```js
res.download('/tmp/report.pdf', 'monthly-report.pdf');
```
- Scenario: Export CSV / invoice download.

10) res.type(type)
- Kya: Set Content-Type header (e.g., 'json', 'html', 'text/csv').
- Kab: Before send when you need to override or ensure type.
- Example:
```js
res.type('csv');
res.send(csvData);
```
- Scenario: Serving CSV or custom content types.

11) res.set(headerNameOrObject)
- Kya: Set response headers.
- Kab: When custom headers needed (CSP, caching, custom metadata).
- Example:
```js
res.set('Cache-Control', 'no-store');
res.set({ 'X-Powered-By': 'Pritam' });
```
- Scenario: Add security headers (though helmet is recommended).

12) res.get(headerName)
- Kya: Read a response header (less common) — mostly `req.get()` used for request headers.
- Example:
```js
const v = res.get('Content-Type');
```

13) res.location(url)
- Kya: Set Location header (useful with 201 responses).
- Kab: When creating resource and giving URI.
- Example:
```js
res.location(`/users/${id}`).status(201).json({ id });
```
- Scenario: POST /users -> return 201 and Location header pointing to /users/:id.

14) res.append(field, value)
- Kya: Add value to existing header (like appending to Set-Cookie, Link, Vary).
- Example:
```js
res.append('Link', '</style.css>; rel=preload; as=style');
```

15) res.end()
- Kya: Ends response without data (low-level). Used rarely when streaming.
- Example:
```js
res.status(204).end(); // no content
```

16) res.locals
- Kya: Object attached to response for passing data across middleware and views.
- Kab: To share data for templates or later middleware.
- Example:
```js
app.use((req,res,next) => {
  res.locals.user = req.user;
  next();
});
```
- Scenario: A logged-in user available to templates via `res.locals.user`.

17) res.finished / res.headersSent
- Kya: Properties to check if response is already sent.
- Use to avoid sending headers twice.

Common patterns / scenarios summary
- API success: `res.status(200).json(data)` or `res.json(data)` (defaults 200).
- Resource created: `res.status(201).location('/resource/123').json({ id: 123 })`.
- Validation error: `res.status(400).json({ error: 'email required' })`.
- Unauthorized: `res.status(401).json({ error: 'invalid token' })` or `res.redirect('/login')` in web flow.
- Forbidden: `res.status(403).send('Forbidden')`.
- Not found: `res.status(404).render('404')` or `res.status(404).json({ error: 'Not found'})`.
- File download: `res.download(filePath, 'report.pdf')`.
- Set cookie: `res.cookie('sid', sid, { httpOnly: true })` on login.
- Logout: `res.clearCookie('sid'); res.redirect('/')`.

Tips & best practices
- Chain methods: `res.status(201).json({ id })` — Express returns res so chaining works.
- Use semantic status codes (401 vs 403 difference matters).
- Use `res.locals` to pass data to templates instead of globals.
- Use `httpOnly` and `secure` for auth cookies; consider SameSite.
- Don’t call `res.send()` or `res.json()` more than once — check `res.headersSent`.
- Prefer `res.json()` for APIs (explicit Content-Type).
- For server-rendered apps use `res.render()` and only set `res.json()` for APIs.

A few small code patterns (quick templates)

Login (API) — set cookie:
```js
app.post('/login', async (req, res) => {
  const user = await auth(req.body);
  if (!user) return res.status(401).json({ error: 'Invalid creds' });
  const token = createJwt(user);
  res.cookie('token', token, { httpOnly: true, secure: true, maxAge: 86400000 });
  res.json({ ok: true });
});
```

Create resource:
```js
app.post('/notes', async (req, res, next) => {
  try {
    const note = await createNote(req.body);
    res.location(`/notes/${note.id}`).status(201).json(note);
  } catch (err) { next(err); }
});
```

Render page with locals:
```js
app.use((req, res, next) => {
  res.locals.nav = getNavFor(req.user);
  next();
});
app.get('/dashboard', (req, res) => {
  res.render('dashboard', { user: req.user });
});
```

Hope yeh overview tumhe clear kar dega — agar chaho toh main ek mini cheat-sheet file bana ke dedunga jise tum copy/paste kar sako aur practice kar sako. Koi specific method pe aur example chahiye?









PART 2 

Bilkul Pritam — chal main ab ye sab Express `res` methods ekdam clear, memorable aur lifetime‑worthy bana ke deta hoon. Main Hindi/Hinglish mix mein samjhaunga, short one‑liners, real‑life analogies, jab use karna hai, safe patterns, aur short code examples jisse tum turant yaad rakh sako. Har method ka “kab aur kyun” clear hoga.

Pehele ek mental model (yaad rakhne ke liye)
- Socho server ek post office hai. `res` = post office ka clerk jo response deliver karta hai. Clerk ke paas kuch tools hain: stamp (status), envelope (headers), body (send/json/render), cookies (sealed notes), redirect slip, file parcel, aur final sign‑off (end). Har tool ka ek correct waqt hota hai.

Important properties (quick)
- res.status(code) — set HTTP status (stamp)
- res.set(name, val) / res.get(name) — set/read headers (envelope)
- res.type(t) — set Content-Type
- res.cookie(name, val, opts) / res.clearCookie(name) — set/clear cookies (sealed notes)
- res.json(obj) — send JSON (API)
- res.send(body) — generic send
- res.render(view, data) — server render template (HTML page)
- res.redirect(urlOrStatus, url) — redirect client
- res.location(url) — set Location header (often with 201)
- res.sendFile(path) / res.download(path, name) — send file / force download
- res.append(field, val) — append header value
- res.locals — carry data across middleware -> views
- res.end() — end response (low-level)
- res.headersSent / res.finished — check if already sent

Ab detail — each method, short meaning, when, example, mnemonic.

1) res.status(code)
- Meaning: HTTP status set karna (200, 404, 500 …).
- Kab: Jab default 200 nahi sahi (errors, created, no content).
- Why: Clients parse behavior based on status.
- Example:
  ```js
  res.status(404).json({ error: "User not found" });
  ```
- Mnemonic: “Stamp the letter” — choose correct stamp.

2) res.send(body)
- Meaning: Generic response — string, Buffer, object (object -> JSON).
- Kab: Quick response; static HTML/text; small APIs.
- Example:
  ```js
  res.send("OK");
  res.send(Buffer.from("data"));
  ```
- Note: If you pass object, Express sets JSON automatically.
- Mnemonic: “Give the parcel” — any kind of parcel.

3) res.json(obj)
- Meaning: Sends JSON and sets Content-Type: application/json.
- Kab: API responses, always prefer over res.send for structured data.
- Example:
  ```js
  res.status(200).json({ id: 1, name: "Pritam" });
  ```
- Mnemonic: “Give JSON parcel” — API reply.

4) res.render(view, data)
- Meaning: Server-side template render (EJS/Pug/Handlebars).
- Kab: Traditional SSR pages (login page, dashboard).
- Example:
  ```js
  app.set("view engine", "ejs");
  res.render("profile", { user });
  ```
- Mnemonic: “Print and hand out the brochure” — render an HTML page.

5) res.redirect(urlOrStatus, url)
- Meaning: Tell client to go to another URL (302 default), optionally give status (301/302/...).
- Kab: After POST (PRG pattern), moved pages, auth flows.
- Example:
  ```js
  res.redirect("/login");
  res.redirect(301, "https://example.com/new");
  ```
- Mnemonic: “Give them a map” — send user to different place.

6) res.cookie(name, value, options)
- Meaning: Set Set‑Cookie header.
- Kab: Auth sessions, remember‑me, CSRF tokens.
- Best options: httpOnly: true, secure: true, sameSite: 'lax' or 'strict'.
- Example:
  ```js
  res.cookie("sid", token, { httpOnly: true, secure: true, maxAge: 86400000 });
  ```
- Mnemonic: “Seal a private note” — keep client‑side small secret.

7) res.clearCookie(name, options)
- Meaning: Remove cookie (set expired).
- Kab: Logout.
- Example:
  ```js
  res.clearCookie("sid").redirect("/login");
  ```

8) res.sendFile(path, options, cb)
- Meaning: Send file as response (proper headers).
- Kab: Serve static/downloadable file from server disk.
- Example:
  ```js
  res.sendFile(path.join(__dirname, "files", "report.pdf"));
  ```
- Security tip: use absolute path and validate input to avoid path traversal.
- Mnemonic: “Send physical file” — deliver a file parcel.

9) res.download(path, filename?, options?, cb?)
- Meaning: Send file and force browser to download (Content-Disposition: attachment).
- Kab: Export CSV, invoice downloads.
- Example:
  ```js
  res.download("/tmp/report.pdf", "monthly.pdf");
  ```

10) res.type(type)
- Meaning: Manually set Content‑Type header (e.g., 'json','html','csv').
- Kab: When you build custom responses or want to ensure correct type.
- Example:
  ```js
  res.type("csv").send(csvString);
  ```

11) res.set(field, value) / res.header(field, value)
- Meaning: Set response header(s).
- Kab: Add custom headers (CSP), caching headers, content headers.
- Example:
  ```js
  res.set("Cache-Control", "no-store");
  res.set({ "X-App": "Pritam", "X-Version": "1" });
  ```
- Mnemonic: “Stick a label on the envelope”.

12) res.location(url)
- Meaning: Set Location header (used with 201 or redirects).
- Kab: After creating resource, set URI where it lives.
- Example:
  ```js
  res.location(`/users/${id}`).status(201).json({ id });
  ```
- Mnemonic: “Write address on parcel”.

13) res.append(field, value)
- Meaning: Add value to an existing header (e.g., Link, Set-Cookie).
- Kab: When multiple values allowed.
- Example:
  ```js
  res.append("Link", "</app.css>; rel=preload");
  ```

14) res.locals
- Meaning: Object to store data for views and later middleware.
- Kab: Pass data from auth middleware to templates.
- Example:
  ```js
  app.use((req, res, next) => {
    res.locals.user = req.user;
    next();
  });
  // In view you can read user
  ```
- Mnemonic: “Post-it note stuck on parcel for next handlers”.

15) res.end()
- Meaning: End response (low-level) — no body.
- Kab: Streams or when you already wrote headers and want to finish.
- Example:
  ```js
  res.status(204).end();
  ```

16) res.headersSent / res.finished
- Meaning: Boolean flags telling if headers/body already sent.
- Kab: To avoid sending multiple responses; check before sending.
- Example:
  ```js
  if (!res.headersSent) res.status(500).send("Oops");
  ```

17) res.jsonp(obj)
- Meaning: JSONP response (old; for script tag cross-domain).
- Kab: Rarely used nowadays; prefer CORS & fetch.
- Example:
  ```js
  res.jsonp({ ok: true });
  ```

Best Practices — life‑long rules (must remember)
- Always set meaningful status codes (200 vs 201 vs 204 vs 400 vs 401 vs 403 vs 404 vs 500).
- Prefer res.json() for APIs (explicit Content-Type).
- For server‑rendered apps use res.render() not res.json().
- Use secure cookie flags: httpOnly, secure, sameSite.
- Don’t call res.* twice — guard with res.headersSent.
- Use res.location + 201 when creating resources (RESTful).
- Validate file paths before res.sendFile to prevent traversal.
- Use res.locals for passing data to templates; don’t mutate globals.
- Centralize errors using error‑handler middleware (next(err) -> res.status(500).json(...)).
- Avoid leaking internal error details in production — log internally, send generic message externally.

Quick real-life scenarios (3 common flows)

A) Login flow (web app)
- Verify credentials
- On success: set cookie + redirect home
  ```js
  res.cookie("sid", token, { httpOnly:true, secure:true });
  res.redirect("/");
  ```

B) Create resource (API)
- Create DB record -> return created & location
  ```js
  const user = await createUser(body);
  res.location(`/users/${user.id}`).status(201).json(user);
  ```

C) File download (document)
- Force download with friendly filename
  ```js
  res.download(pathToFile, "invoice-123.pdf");
  ```

Memory hooks (one-liners to remember)
- status = stamp; json = API parcel; send = generic parcel; render = brochure; redirect = map; cookie = sealed note; sendFile/download = file parcel; location = address; locals = post-it note.

Cheat‑sheet (copy/paste for practice)
```js
// API success
res.status(200).json({ ok: true });

// Created with Location
res.location(`/items/${id}`).status(201).json(item);

// Validation fail
res.status(400).json({ error: "email required" });

// Auth missing
res.status(401).json({ error: "Unauthorized" });

// Forbidden
res.status(403).send("Forbidden");

// Not found (page)
res.status(404).render("404");

// Set cookie and redirect (login)
res.cookie("sid", token, { httpOnly: true, secure: true }).redirect("/");

// File download
res.download("/tmp/report.pdf", "report.pdf");

// Send plain text
res.type("text/plain").send("OK");

// End with no content
res.status(204).end();
```

Ab tum try karo (practice tasks — 3 mins each)
1. Implement login route that sets secure cookie and redirects.
2. Implement POST /notes that validates body -> 201 + Location on success.
3. Implement logout route that clears cookie and redirects to landing.

Agar chaho main ye teen tasks ka scaffold code bana ke de dunga jisse tum run karke test kar sako. Kya chahoge? Batao Pritam — aur agar koi specific method pe aur deep example/edge cases chahiye toh bol, main step‑by‑step bana dunga. Happy coding! 🚀

  <!-- M 0 100 Q 0 25 100 100 -->