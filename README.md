# THE DEBRIEF

An editorial site with Supabase-backed essays and an authenticated editor area.

## Set up the backend

1. Sign in at [Supabase](https://supabase.com/dashboard), create an organization if
   needed, and choose **New project**. Pick a region close to your audience. Save
   the database password in a password manager; it is not used by this frontend.
2. In the project's **SQL Editor**, run
   [`supabase/schema.sql`](./supabase/schema.sql) only for a fresh project. For
   the existing project, run only
   [`supabase/migrations/20261228_add_music_category.sql`](./supabase/migrations/20261228_add_music_category.sql)
   to allow essays in the new Music category; do not rerun the base schema.
3. In **Authentication**, create an editor user with email and password. Keep
   public sign-ups disabled; only accounts explicitly added to the allow-list
   can edit.
4. Copy the new user's ID from the user details and add it to the allow-list
   using the SQL Editor:

   ```sql
   insert into public.editor_access (user_id)
   values ('YOUR_AUTH_USER_UUID');
   ```

5. In the project's **Connect** dialog, copy the project URL and its
   **publishable** API key (starts with `sb_publishable_`). Copy
   `.env.example` to `.env`, then set `VITE_SUPABASE_URL` and
   `VITE_SUPABASE_PUBLISHABLE_KEY` in `.env`. A publishable key is intended for
   browser code; never use a secret key (or legacy `service_role` key) here.
6. Under **Authentication → URL Configuration**, set the local site URL to
   `http://localhost:5173` and add `http://localhost:5173/**` to the allowed
   redirect URLs. Add your production domain there after deployment.
7. Restart the dev server after changing `.env`, then open `http://localhost:5173`
   and choose **Editor sign in**.

The category navigation is horizontally scrollable and includes Politics,
Culture, Music, History, and Technology. The editor is available by opening
`#/admin` directly; there is no editor link in the public navigation. It
supports sign-in, rich-text formatting, inline HTTPS images, preview, draft
auto-save, publishing, editing, and deleting. Essays are public only when
their status is `published`. The allow-list and row-level security policies
enforce editor permissions in Postgres; hiding the editor route is not used as
an access control.

Article pages include a Share button that uses the device's native share sheet
when available and otherwise copies the essay link. The site icon and web app
manifest provide browser-tab and home-screen shortcut icons.

## Run locally

```sh
npm install
npm run dev
```

For a production build, run `npm run build`. Configure `VITE_SUPABASE_URL` and
`VITE_SUPABASE_PUBLISHABLE_KEY` in the deployment platform before building.
